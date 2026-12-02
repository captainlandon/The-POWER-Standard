# Changelog

Notable methodology, data, and platform changes. Methodology changes are listed first because choices about schemas, evidence, and classification can themselves exercise civic power.

## Unreleased — Hub foundation (Phase A)

### Methodology
- **Canonical accountability chain updated.** The chain now has eight links ending in **Participation**: Problem → Authority → Public Actor → Commitment → Resources → Implementation → Outcomes → Participation. **Evidence and correction** are a layer under every link rather than the final link. Updated in the README, ROADMAP, website homepage, and the on-screen chain component (which also now distinguishes *Authority* from *Public actor*).
- Added **Participation Ledger** types (`ParticipationOpportunity`, `InstitutionalResponse`, `InfluenceLevel`) as groundwork for the eighth link.

### Platform
- **Permalinks:** every view and record now has a URL (`/commitments/:id`, `/evidence/:id`, …), with back/forward support, page titles, and a not-found page for unknown addresses or record ids.
- **Global IDs and citation:** record pages show `power:<type>:<id>`, the data status, and one-click permalink / text citation / JSON citation. Citations always state the data status.
- **Corrections are saved:** submissions go to a server review queue (append-only, hash-chained, integrity-checked) and are kept locally in the browser. Submitter email is never returned publicly.
- **API hardening:** rate limits (general API, AI endpoints, corrections), optional access token for AI endpoints (`POWER_AI_ACCESS_TOKEN`), request body limit reduced from 10 MB to 256 KB, security headers, JSON 404 and error responses without internals.
- **AI provenance:** each AI call records requested model, provider-reported model version, prompt hash, input hash, output hash, and fallback status. The model is configurable via `GEMINI_MODEL`, and a warning is logged if left on the floating alias.
- **Tests:** unit tests for routing, record identity and citation, rate limiting, the corrections store, and the AI audit log. Tests run in CI.

### Documentation
- `docs/HUB.md`: what the civic hub is, its guarantees, spokes, neutrality boundary, shared vocabulary, and planned interop events.
- `DATA_LICENSE.md`: proposed CC BY 4.0 for civic records (code remains MIT).
