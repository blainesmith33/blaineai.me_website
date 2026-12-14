# blaineai.me

blaineai.me is the public-facing website for the blAIne ecosystem. It introduces the initiative, explains its principles and broader direction, and presents selected projects at different stages of development. The website is maintained separately from the systems it describes.

The site's broader purpose is to help visitors develop a deeper understanding of the ideas, relationships, evidence and work behind blAIne—not simply repeat short-form social content. The longer-term direction has included an experience-led, continuity-aware environment for exploring the ecosystem. That broader vision should not be confused with functionality currently implemented in the maintained site.

## Current status — 2026-12-13

**In progress — historical recovery and reconciliation.** Website development and final project-profile revisions are deferred until the relevant project reconciliations are complete. The next historical review session will resume when Codex usage is available. This README is an interim status record, not a declaration of reconciliation completion or migration readiness.

## Current implementation

The maintained website is a small static site in `site/`:

- `index.html` — opening page and entry to the introduction.
- `introduction.html` — explains blAIne, the multi-model orchestration direction, specialized systems and guiding principles.
- `projects.html` — presents six selected project areas: KGI, CICS, Engineering RAG Corpus, Shared RAG (RAGS), PEIS and DAIDP.
- `styles.css`, `script.js` and `favicon.svg` — shared presentation, opening transition, responsive navigation and site icon.

There is no build step. The pages are ordinary HTML, CSS and JavaScript. The maintained site does not currently provide a backend, account system, AI-powered navigation, production project registry, adaptive visitor profiles, or a complete interactive ecosystem explorer. The contact section currently identifies that a public contact destination is still to be added.

The six project descriptions are editorial snapshots, not authoritative project status records. Preliminary comparisons identified potentially outdated CICS, RAGS and PEIS descriptions. Final corrections to all six profiles are deferred until the respective project reconciliations establish reliable current baselines.

## Preview the website

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [the local site](http://127.0.0.1:8000/). Serve only `site/`.

## Separate experimental prototype

`prototype/v0/` contains a separate guided-orientation experiment. It explores local visitor names and preferences, explanation levels, a seven-topic orientation and an ecosystem-unlock/destination experience.

This is not the maintained production site and is not a deployed AI service. Its identity and preference state are browser-local, not authenticated accounts. The implementation remains incomplete: tone has limited effect on rendered content, some state is shared across visitor profiles, and destination actions and post-orientation exploration are unfinished. Treat the prototype and its charter as experimental evidence, not as proof that the broader experience has shipped or that every historical requirement remains current.

## Repository guide

- [PROJECT_STATUS.md](PROJECT_STATUS.md) records implementation observations, limitations, historical direction and outstanding review. It is a dated checkpoint; consult the current Git history and reconciliation record before relying on its historical Git-state statements.
- [prototype](prototype/) contains the separate experiment, its charter and retained variants.
- [planning](planning/) preserves early direction and content inventory.
- [docs](docs/) contains recovery, governance, architecture, project-profile and reconciliation material. Historical proposals and assistant recommendations are not automatically approved requirements.
- [content](content/) contains draft and historical public copy; verify provenance and acceptance before reuse.
- [historical](historical/README.md) indexes recovered website versions, source excerpts, conversation exports, provenance records and the read-only verifier.
- [Reconciliation record](docs/recovery/reconciliation_2026-12-12.md) documents the evidence review, recovery lineage, unresolved questions and review boundaries.

## Historical preservation and review status

The historical archive includes recovered original website versions, source excerpts, derived records, indexes, recovery ledgers, verification tooling, and 42 original conversation-export files (21 Markdown and 21 raw JSON files representing 20 distinct conversation IDs, including an alternate export pair). The 42 files were checked against their original Git blobs by SHA-256 on 2026-12-13; the recorded result was 42 of 42 passing.

These recovered exports are preserved as historical evidence. Their presence does not make every statement current, establish that a proposal was accepted, or authorize public disclosure. The wider historical reconciliation remains incomplete; uncovered conversations, attachments, attribution questions, missing versions and publication/privacy review remain open in the reconciliation record.

The previous account's central export remains outside this project. Current-account working exports in `extracted_chats/` are local and ignored for new commits. Older Git history may still contain transcript material, so a clone or repository history must be reviewed for privacy and publication risks before distribution.

## Work in progress

The latest recorded historical review checkpoint (2026-12-13, 16:45 Arizona) reports:

| Review measure | Recorded status |
| --- | --- |
| Conversations screened | 1,081 |
| JSON conversations selected for review | 113 |
| Completed dialogue passes | 68 |
| Pending or partial dialogue passes | 45 |
| Source-index mappings | 970 |
| Recovered original conversation exports | 42/42 verified against original Git blobs |

These are checkpoint counts, not a new independent verification or a measure of overall project completion. Two additional inferred text-only conversations reached the end of their available text.

Remaining work:

- Resume the historical dialogue review at the recorded checkpoint and recover outstanding artifacts and versions without overwriting historical evidence.
- Reconcile historical decisions, corrections, rejected proposals and unresolved requirements against the current website and prototype.
- Resolve source attribution and attachment gaps where evidence permits.
- Complete privacy and publication review, then present the reconciliation for owner acceptance before migration.
- After the relevant ecosystem project reconciliations, update the website's project profiles and finalize the README and PROJECT_STATUS together.

## Unknowns and unresolved decisions

- Whether all relevant historical artifacts and original website versions can be recovered, including missing ZIPs and unverified uploads.
- The account origin of conversation 6b184cdd and the exact source of certain historical rendered versions.
- Which historical experience requirements remain in scope for the next maintained website version.
- Final onboarding, navigation, visitor continuity, adaptive explanation and participation architecture.
- The current live deployment source, configuration and release process.
- The final public contact destination and which historical material, project details and progress evidence may be published.
- Authoritative maturity and relationship descriptions for the six displayed projects, pending their own reconciliations.
- The migration destination and treatment of sensitive Git history, pending owner review.

No new website features, publication, migration or changes to project scope are authorized by this status update.

## Scope and status discipline

The current static site is the maintained implementation. The guided prototype is experimental. The broader experience-led website vision, including deeper continuity, adaptive explanation and optional exploratory navigation, is a longer-term direction whose production scope remains subject to reconciliation and owner review.

Keep these distinctions explicit:

- historical idea is not automatically an approved requirement;
- approval is not proof of implementation;
- source files and reproducible checks establish implementation evidence;
- a project summary is not a substitute for its authoritative repository evidence;
- preservation is not publication approval.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) and the [reconciliation record](docs/recovery/reconciliation_2026-12-12.md) for the detailed evidence and outstanding work.
