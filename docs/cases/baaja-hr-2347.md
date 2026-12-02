# BAAJA (H.R. 2347): federal reference case

Status: **Reference case (draft), POWER-compiled.** Compiled December 2, 2026. Not yet steward-reviewed.

Link: `/#/case-baaja`

## Why this case

BAAJA (the Bipartisan American Affordability and Jobs Act of 2026) is the largest change to federal environmental review in decades. It is POWER's first federal record and its first test of three tools at once:

- the accountability chain: what was promised, who must act, by when;
- the obligation tracker: statutory deadlines dated from enactment;
- the Source Spectrum: who covered it and what each kind of source left out.

POWER takes no position on the law. The case records what it requires and what follows.

## What is established

| Fact | Source | Check |
| --- | --- | --- |
| Senate passed H.R. 2347 as amended, 62–33, 5 not voting, Nov 19, 2026 | Senate roll call 270 | Read from senate.gov, Dec 2 |
| House concurred 249–176, 8 not voting, Dec 1, 2026 (R 202–11, D 46–165, I 1–0) | House Clerk roll 332 | Read from clerk.house.gov, Dec 2 |
| Awaiting presidential action as of Dec 2, 2026 | — | Update on signature or veto |

## What is pending verification

- Every section number, deadline and funding figure, which come from the C2ES section-by-section summary. Each must be checked against the enrolled text.
- The data-center threshold. Some coverage reports a 20 MW threshold, while the C2ES summary says the manager's amendment removed it. This disagreement is shown in the Source Spectrum on purpose.

## Update protocol

1. On enactment, set `enactmentDate` in `src/data/cases/baajaCase.ts`. Deadlines then date themselves.
2. Status changes to Met or Missed only with a linked source (`evidence.url`). A passed deadline alone shows "Past due: evidence needed".
3. Record appropriations separately from authorizations.
4. Add coverage to wire, independent and international categories before any public claim about coverage gaps.

## Corrections

Open an issue with the evidence ID, the contested statement, a counter-source and the date. Disagreement alone does not remove a record.
