# The POWER Standard

> **Visiting from Civic Tech DC?** Explore our [three-project civic technology showcase](./docs/CIVIC_TECH_DC_SHOWCASE.md): **POWER Standard · Panoptica · Prism**. POWER is publicly available here; the other project codebases remain private pending release reviews.

**The POWER Standard is a nonpartisan civic-accountability platform that connects public problems, institutional authority, public plans, implementation, outcomes, and evidence so people can see who can act, what was promised, what happened, and what remains unresolved.**

> “Knowledge will forever govern ignorance; and a people who mean to be their own governors must arm themselves with the power which knowledge gives.” — James Madison

## Why POWER exists

Public accountability is difficult because the relevant information is fragmented across campaigns, legislation, budgets, agencies, public records, government websites, and news coverage. Residents are often left to answer basic questions on their own:

- What problem is being addressed?
- Who actually has authority to act?
- What was proposed or promised?
- What resources were committed?
- What was implemented?
- What outcomes followed?
- What evidence supports those conclusions?
- Where can public participation meaningfully affect the process?

POWER is being built to organize those pieces into a transparent, source-linked public record.

## The core accountability chain

```text
Problem → Authority → Public actor → Commitment → Resources → Implementation → Outcomes → Participation
└──────────────────── Evidence and correction apply to every link ────────────────────┘
```

Evidence is not a final step. Every link cites its sources, states what those sources do and do not establish, and can be challenged.

The goal is not to tell users what political conclusion to reach. The goal is to make the underlying record easier to inspect, understand, compare, and challenge.

## After an election: participation and nonparticipation

Election day does not end the record. A campaign plan stays citeable. After certification, a proposed mandate links that plan to the office and term the winner now holds.

- **If the official opts in**, they can confirm, amend or dispute the record. Their record is labeled **Attested**.
- **If the official does not opt in**, POWER compiles a clearly attributed account from public evidence: budgets, bills and votes, hearings, agency reports, journalism and outcome data. That record is labeled **POWER-compiled**.

Both paths follow the same evidence rules and the same challenge process. Silence carries no adverse inference. Candidates who do not take office keep their plans in campaign history.

| Status | Meaning |
| --- | --- |
| Submitted | The candidate or office provided the text directly |
| Attested | The office confirmed POWER's representation. This is not a POWER verification of the office's claims |
| POWER-compiled | Assembled from public evidence with clear attribution |
| Disputed | The actor disputes POWER's representation |

### The Participation Mark (proposed)

The Participation Mark signals that a public actor has voluntarily opted into POWER and shares information through it. It conveys participation only. It is **not** an endorsement, a ranking or a certification of truthfulness or performance. Officials who do not take part receive no badge, positive or negative, and their records are documented from public evidence under the same rules.

**Participation is voluntary. The expectation of accountability is not.**

## Related instruments

POWER is one of four distinct, interoperable instruments developed under the Tao Institute for Actualization:

- **Panoptica** examines how institutions exercise power.
- **Prism** supports structured public deliberation with evidence.
- **POWER** tracks what public institutions commit to and what follows.
- **Compass** is the civilian intelligence instrument. It helps people interpret the issues that affect them from their own perspective, with privacy as a design priority.

Canonical terms for all POWER surfaces are maintained in [docs/VOCABULARY.md](./docs/VOCABULARY.md).

## Core principles

### Authority Before Accountability
Establish what an office, institution, or actor can actually control before assigning responsibility.

### Evidence Before Judgment
Separate sourced facts from interpretation and make evidentiary support visible.

### Influence Before Participation
Before asking people to participate, show what remains open to influence, who ultimately decides, and how public input can affect the process.

### Nonpartisanship Is Not False Balance
Competing claims should not receive equal evidentiary weight when the underlying evidence is unequal.

### Official Does Not Mean Infallible
An official source can establish what an institution reported, enacted, spent, or recorded without being treated as universal or unquestionable truth.

### Unknown Is a Valid Answer
Missing or inconclusive evidence should remain unknown rather than being converted into a score or assumption.

### Comprehension Before Complexity
Civic information should be understandable without requiring prior expertise in law, policy, budgeting, or government procedure.

### Participation Requires Feedback
People should be able to see what happened after they participated and whether their input affected a decision.

### POWER Must Be Auditable Too
The platform’s methodology, classifications, sourcing rules, corrections, and revisions should themselves be inspectable and versioned.

## Planned platform components

POWER is being designed as both a public-facing platform and a civic-accountability methodology. Planned components include:

- **Problem Atlas** — structured records of public problems, their scope, evidence, affected populations, responsible institutions, and status.
- **Power Map** — maps institutions, offices, authority, responsibilities, dependencies, and veto points.
- **POWER Plans** — versioned, source-linked representations of proposed public action, including authority, resources, timelines, assumptions, constraints, and intended outcomes.
- **Plan Comparison** — compares plans without reducing them to partisan rankings or simplistic winner/loser scores.
- **Mandate Ledger** — connects commitments to legislation, budgets, administrative actions, implementation evidence, revisions, blockers, and outcomes.
- **Evidence Layer** — exposes sources, evidentiary strength, limitations, provenance, and what a source does or does not establish.
- **POWER Learn** — plain-language civic education explaining how government processes work and how decisions move through institutions.
- **My Civic Context** — helps users understand which institutions and representatives affect them and what those offices do or do not control.
- **Participation Context** — shows what stage a decision is in, what remains negotiable, who decides, and what kind of influence a participation mechanism actually provides.
- **Participation Ledger** — records opportunities for public input, institutional responses, changes made, explanations given, and final decisions.
- **Civic Action** — identifies lawful, nonpartisan participation mechanisms relevant to a user’s objective and jurisdiction.
- **Civic Wire** — a record-centered stream of meaningful updates to plans, commitments, implementation, and evidence.
- **Flourishing Outcomes** — explores multidimensional public outcomes without collapsing them into a single ideological score.

## What POWER is not

POWER is **not** intended to be:

- a partisan campaign platform;
- an endorsement or election-prediction system;
- a simplistic political scorecard;
- a replacement for journalism, government records, or civic organizations;
- a system that treats the existence of a statement as proof of implementation;
- a system that treats appropriations as expenditures, implementation as outcomes, or outcomes as proof of causation.

POWER is intended to help users distinguish those categories more clearly.

## Civic participation model

POWER treats meaningful participation as a process rather than a button:

```text
Understand the problem
        ↓
Identify who has authority
        ↓
Understand the decision process
        ↓
See what remains open to influence
        ↓
Choose an available participation mechanism
        ↓
Participate
        ↓
Track what happened
        ↓
Inspect the evidence
```

This design is intended to reduce the gap between being told that participation is available and understanding whether, where, and how participation can actually matter.

## Current status

POWER is under active development and validation. The current work includes:

- refining the data model and methodology;
- developing the working prototype;
- improving accessibility and mobile usability;
- incorporating real public records;
- defining sourcing, evidence, correction, and governance rules;
- testing civic-literacy and participation workflows;
- preparing user research and community validation;
- documenting contributor workflows and a public roadmap.

This repository should be treated as a developing project rather than a finished public authority or production data service.

## Public website

The explanatory POWER website is available at [power-standard-home.bandolando28.chatgpt.site](https://power-standard-home.bandolando28.chatgpt.site).

Its source is preserved in [`website/`](./website/), including the homepage, platform architecture, methodology, POWER Retrospective, American political parties primer, visual assets, and the conversation-to-site audit used for the current release. The public website and the React platform prototype are related but distinct surfaces:

- `website/` explains the standard, product architecture, safeguards, and current status;
- `src/` contains the interactive React platform prototype;
- production features should migrate into the application only after their data, evidence, accessibility, privacy, and governance requirements are defined.

GitHub is the canonical public source for the explanatory website. The hosted Sites repository is the deployment mirror. Website releases should be synchronized back to `website/` before the release is treated as complete.

## Prototype data and verification status

The prototype contains a mixture of real public institutions, laws, reports, and policy examples together with demonstration records used to test POWER's data model and interface. **A real institution or source name does not automatically mean that every associated prototype claim has been independently verified.**

For public-release safety, unresolved records are treated conservatively as demonstration data until their exact source, date, jurisdiction, scope, and claim boundaries have been checked. A source is considered evidence only for what it actually establishes.

See:

- [DATA_VERIFICATION_LOG.md](./DATA_VERIFICATION_LOG.md) for record-by-record verification decisions and corrections;
- [PROTOTYPE_DATA_POLICY.md](./PROTOTYPE_DATA_POLICY.md) for publication-status rules;
- [PUBLIC_RELEASE_CHECKLIST.md](./PUBLIC_RELEASE_CHECKLIST.md) for the repository publication gate;
- [SOURCE_DATA_CLEANUP_PLAN.md](./SOURCE_DATA_CLEANUP_PLAN.md) for the path from demonstration data to source-level verified records.

The repository also includes an automated release-readiness check that runs type checking, civic-data release checks, and a production build. Automation supplements manual verification; it does not replace it.

## Technology

The current prototype uses:

- React
- TypeScript
- Vite
- Tailwind CSS
- Express
- Google GenAI tooling

The technology stack may evolve as the project moves from prototype to validated civic infrastructure.

## Design approach

POWER aims to combine the reliability and accessibility expected of public-service software with a distinct civic-institutional identity. Design priorities include:

- accessibility as civic access;
- mobile-first and responsive interfaces;
- plain language;
- progressive disclosure;
- source visibility and provenance;
- clear process visualization;
- nonpartisan visual language;
- usability testing with real people;
- transparent uncertainty and limitations.

Relevant design and research influences include public-service design systems, civic-design research, digital-participation research, and the broader civic-technology ecosystem.

## Contributing

POWER is being developed as public-interest civic infrastructure and welcomes contributors interested in areas such as:

- frontend and full-stack development;
- UX and accessibility;
- civic data and public records;
- public policy and government process research;
- information architecture;
- data modeling and provenance;
- usability testing;
- documentation;
- civic participation research;
- governance and methodology design.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution standards, workflow, evidence requirements, accessibility expectations, and suggested first contributions.

See [ROADMAP.md](./ROADMAP.md) for current priorities, validation phases, contributor-readiness work, and the path from prototype to validated civic infrastructure.

Security-sensitive findings should follow [SECURITY.md](./SECURITY.md) rather than being posted publicly before remediation.

## License

This repository is licensed under the terms in [LICENSE](./LICENSE).

## Project direction

The immediate goal is to move POWER from a working concept and prototype into a validated, maintainable civic platform by combining real public data, transparent methodology, user research, open-source collaboration, and community partnerships.

The long-term objective is straightforward:

**Make it easier for people to understand public problems, identify who has power to act, follow what government says it will do, inspect what actually happened, and participate with clearer knowledge of where their influence can matter.**



## AI evidence implementation

See [implementation and validation](docs/AI_IMPLEMENTATION.md) and [AI change review evidence](docs/AI_CHANGE_EVIDENCE.md) for this bounded implementation, test results and remaining gates.
