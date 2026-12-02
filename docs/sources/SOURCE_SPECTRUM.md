# Source Spectrum — method v0.1

Status: **Research concept**. Adopted for prototyping December 1, 2026. Not a public feature.

## Purpose

POWER tracks what public institutions commit to and what follows. The Source Spectrum adds a second view of the same issue: **who covered it, how they framed it, and who did not cover it at all.** Corporate, public, independent, international and local outlets often report one event in very different ways, or not at all. Setting their coverage side by side helps the public see the whole picture and judge it for themselves, which serves democratic participation better than any single feed.

## Rules

1. **Primary records first.** Every issue is anchored in an official record (Congress.gov, DC LIMS, DC Register, an agency order). Coverage without one stays in draft (`publicationStatus: 'blocked: no primary record'`).
2. **Describe, never rate.** Outlets carry a category, a funding type and a factual funding or ownership note. There is no trust score, bias score, ranking or grade. The code rejects any such field (`RATING_FIELD:*`).
3. **Label funding that can shape framing.** State-funded outlets (for example Al Jazeera, funded by Qatar, and Deutsche Welle) must carry a funding note or validation fails.
4. **Report gaps.** All nine categories always appear. A category with no collected coverage is shown as a gap, never hidden.
5. **Reported is not established.** A claim found only in news or stakeholder coverage is marked "Reported, not established". A claim also found in a linked primary record is marked "In the primary record". Claims raised by only one category are surfaced so readers can see what others left out. Establishing a claim still requires the evidence workflow (`src/lib/evidenceDraft.mjs`) and human review.
6. **No automated collection.** The module never fetches URLs or calls a model. People collect, date and link coverage. AI may later help draft summaries, which are labelled and reviewed under the same rules as evidence drafts.

## Categories

Primary records · Wire services · National commercial · Public and nonprofit media · Independent and reader-funded · International · Local and community · Policy and trade press · Stakeholder statements.

## Where it lives

- Logic: `src/lib/sourceSpectrum.mjs` (tested by `tests/sourceSpectrum.test.mjs`, run in `npm run test:evidence` and CI)
- Starter catalog and DC housing example: `src/data/sourceSpectrum.ts`
- Interface: Civic Wire → **Source Spectrum** tab

## Open before any public use

- Steward review of every outlet's category and funding note, with a dated source for each note.
- Balance review of the catalog (ideological, geographic and ownership spread), recorded in method notes.
- Collect real coverage for one reference issue, with retrieval dates.
- Decide the correction path for outlets that dispute their description.

## Relation to Prism

POWER holds the sourced record. Prism supports deliberation over it. A Source Spectrum map, once reviewed, is a candidate input to Prism's server-held approved-source corpus. No integration is built yet.
