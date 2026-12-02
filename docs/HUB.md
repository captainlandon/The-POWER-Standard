# POWER as the Civic Hub

**Status:** foundation in place (permalinks, global IDs, citations, hardened API, corrections queue). Persistence, accounts, live ingestion, and the interop event bus are next. See [Roadmap to hub](#roadmap-to-hub).

## What the hub is

POWER is the shared public record of public power. It is where residents, officials, journalists, nonprofits, researchers, and companies follow a public decision through one auditable chain:

```text
Problem → Authority → Public Actor → Commitment → Resources → Implementation → Outcomes → Participation
                       ══ Evidence & correction layer: under every link ══
```

Allied civic tools connect to POWER instead of each keeping its own copy of who holds power and what was promised.

| Who | What the hub gives them |
|---|---|
| Residents | What is being decided where they live, who controls it, what is still open to influence, and what happened after they took part |
| Officials and candidates | A place to submit plans, respond to records, correct errors, and show follow-through (Participation Mark: participation without endorsement) |
| Journalists | Permalinked, citable records with provenance and data status |
| Nonprofits and researchers | API and bulk data across jurisdictions and, through the Retrospective, across eras |
| Allied tools | Shared IDs and events so their outputs attach to POWER records |

## Guarantees

1. **Every record has a permanent address.** `/problems/:id`, `/institutions/:id`, `/people/:id`, `/commitments/:id`, `/evidence/:id`.
2. **Every record has a global ID.** `power:<type>:<id>`, where type is `problem`, `institution`, `actor`, `commitment`, or `evidence`. Spokes use these to point at POWER records.
3. **Every citation states its data status.** Demonstration records cannot be cited as verified fact.
4. **Corrections are kept.** Submissions go to an append-only, hash-chained review queue. The public listing never includes contact details.
5. **AI assistance is auditable.** Every AI call records the requested model, the provider-reported model version, the prompt hash, the input hash, the output hash, and whether the rules-engine fallback ran.
6. *(Next)* **Every change is versioned.** The record store will keep full revision history (ROADMAP Phase B).

## Spokes

| Spoke | Role | Sends to POWER (public view only) | Uses from POWER |
|---|---|---|---|
| **Civic Ledger Core** | Shared engine: notices, deadlines, evidence log, receipts | Deadlines, verified evidence copies, signed receipts | Actor and commitment IDs; commitment dates to track |
| **Standing** | Permitting (BAAJA) | Each matter's review status, comment periods, outcomes | Agencies and officials; project commitments and resources |
| **Panoptica** | Apparatus analysis | Apparatus Maps, choke points, Action Playbooks attached to records | Institution and actor IDs for map nodes |
| **Prism** | Deliberation | Civic-session agreement points and fact-checked claims as Participation evidence | The problem or commitment under deliberation, as the brief |
| **The Witness Ledger** | Contested deaths | Public case records | Agencies and officials involved |
| **Disco** | The person's own client for reaching the hub | Subscriptions, consent receipts, actions the user chooses to take | Alerts and actions it can carry out |

### Neutrality boundary

POWER receives only the **public, neutral view** of any spoke's work. Litigation strategy, privileged material, Tribal sovereign data, and private participant information never enter POWER. This keeps the Participation Mark and POWER's nonpartisan standard credible while POWER serves as the hub.

## Shared vocabulary

**Epistemic status.** POWER's `EpistemicStatus` (Verified, Supported, Derived, Disputed, Unclear, Unknown) is the shared vocabulary. Spokes map onto it. For example, Prism's `contradicted` needs a new **Contradicted** status (proposed). The Core's `provisional` rules map to Derived until counsel verifies them.

**Evidence.** POWER `EvidenceItem` means a graded public source. Community-submitted material with chain of custody lives in the Core's evidence locker and is promoted to a POWER `EvidenceItem` only when it becomes public.

## Interop events (planned)

Spokes and POWER will exchange small, signed events rather than share a database (Prism runs on Firestore, Panoptica on Prisma/Postgres, POWER on Express):

```json
{
  "id": "evt_…",
  "source": "prism",
  "type": "prism.session.converged",
  "subject": "power:commitment:comm-housing-36k",
  "time": "2026-12-02T18:00:00Z",
  "data": { "convergencePoints": ["…"], "sessionUrl": "…" },
  "receipt": { "keyId": "…", "signature": "…" }
}
```

Signatures use the Civic Ledger Core receipt format (`civic-ledger-receipt/v1`), which Disco shares.

## Roadmap to hub

| Phase | Delivers | Status |
|---|---|---|
| A. Crystallize | Canonical chain, permalinks, global IDs, citations, API hardening, AI provenance, corrections queue, data license | **This release** |
| B. Record backbone | Versioned record store, editorial workflow, read API, bulk export | Next |
| C. Real records | 15–20 DC records verified end to end | With B |
| D. People | Accounts, official verification, My Civic Context by address, alerts, Participation Ledger | Planned |
| E. Live and connected | Ingestion via Civic Ledger Core Watch, live Civic Wire, interop events | Planned |
| F. Retrospective pilot | Historical record type; National Housing Act of 1934 | Planned |
