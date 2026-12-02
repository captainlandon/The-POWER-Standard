/**
 * Production hardening for the POWER API: rate limiting, optional access
 * token for AI endpoints, security headers, and an AI provenance log.
 *
 * Dependency-free so it runs anywhere Express runs. In-memory limits are per
 * process; behind multiple instances, put a shared limiter (or the platform's)
 * in front as well.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';

// ---------------------------------------------------------------------------
// Rate limiting (fixed window per client key)
// ---------------------------------------------------------------------------

export interface RateLimitOptions {
  windowMs: number;
  max: number;
  /** Key function; defaults to client IP. */
  keyFor?: (req: Request) => string;
  now?: () => number;
}

export class FixedWindowLimiter {
  private hits = new Map<string, { count: number; resetAt: number }>();
  constructor(private opts: Omit<RateLimitOptions, 'keyFor'>) {}

  /** Returns remaining requests, or -1 with retryAfterMs when blocked. */
  take(key: string): { allowed: boolean; remaining: number; retryAfterMs: number } {
    const now = (this.opts.now ?? Date.now)();
    let entry = this.hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + this.opts.windowMs };
      this.hits.set(key, entry);
    }
    if (entry.count >= this.opts.max) {
      return { allowed: false, remaining: 0, retryAfterMs: entry.resetAt - now };
    }
    entry.count++;
    if (this.hits.size > 10_000) this.sweep(now);
    return { allowed: true, remaining: this.opts.max - entry.count, retryAfterMs: 0 };
  }

  private sweep(now: number) {
    for (const [k, v] of this.hits) if (v.resetAt <= now) this.hits.delete(k);
  }
}

export function rateLimit(opts: RateLimitOptions) {
  const limiter = new FixedWindowLimiter(opts);
  const keyFor = opts.keyFor ?? ((req: Request) => req.ip || req.socket.remoteAddress || 'unknown');
  return (req: Request, res: Response, next: NextFunction) => {
    const r = limiter.take(keyFor(req));
    res.setHeader('RateLimit-Limit', String(opts.max));
    res.setHeader('RateLimit-Remaining', String(r.remaining));
    if (!r.allowed) {
      res.setHeader('Retry-After', String(Math.ceil(r.retryAfterMs / 1000)));
      return res.status(429).json({ error: 'rate_limited', message: 'Too many requests. Please wait and try again.' });
    }
    next();
  };
}

// ---------------------------------------------------------------------------
// Optional access token for AI endpoints
// ---------------------------------------------------------------------------

/**
 * If POWER_AI_ACCESS_TOKEN is set, AI endpoints require header
 * `x-power-ai-token`. If unset, AI endpoints stay open (rate limit still
 * applies) — suitable for demos, not for a public launch.
 */
export function requireAiToken(token: string | undefined) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!token) return next();
    const supplied = req.header('x-power-ai-token');
    if (supplied && timingSafeEqualStr(supplied, token)) return next();
    return res.status(401).json({ error: 'unauthorized', message: 'AI features require an access token on this deployment.' });
  };
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i]! ^ hb[i]!;
  return diff === 0;
}

// ---------------------------------------------------------------------------
// Security headers
// ---------------------------------------------------------------------------

export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
}

// ---------------------------------------------------------------------------
// AI provenance ("POWER Must Be Auditable Too")
// ---------------------------------------------------------------------------

export interface AiProvenance {
  endpoint: string;
  /** Model alias requested. */
  modelRequested: string;
  /** Exact model version the provider reports it used, when available. */
  modelVersion?: string;
  /** Hash of the system instruction — changes whenever the prompt changes. */
  promptSha256: string;
  inputSha256: string;
  outputSha256?: string;
  outcome: 'model' | 'fallback';
  at: string;
}

export const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');

export class AiAuditLog {
  constructor(private filePath: string | undefined) {
    if (filePath) fs.mkdirSync(path.dirname(filePath), { recursive: true });
  }
  record(p: AiProvenance) {
    if (!this.filePath) return;
    try {
      fs.appendFileSync(this.filePath, JSON.stringify(p) + '\n');
    } catch (e) {
      console.warn('AI audit log write failed:', (e as Error).message);
    }
  }
}
