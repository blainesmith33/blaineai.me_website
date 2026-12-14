# blaineai.me project status

**In progress · 2026-12-13**
Evidence baseline `1294964031fd32d56495dafc95a92b9344939488` on legacy main. The review changes are local. Reconciliation, owner acceptance and migration remain open.

## What works

The static opening, introduction and projects pages in [site](site/) are the maintained implementation. The opening has a plain link and a motion-aware transition. Mobile navigation responds to Escape. The projects page describes six areas including shared retrieval. Descriptions and maturity statements need individual review. The PEIS visibility statement conflicts with observed GitHub metadata. The contact prompt lacks a working contact destination.

Local link and browser checks and a live response comparison are recorded in the [reconciliation](docs/recovery/reconciliation_2026-12-12.md). No deployment pipeline, backend, production registry, AI navigation, Astro application or baseline automated test suite was found. The live host's deployment source and configuration remain unverified.

## Separate experiment

[Prototype v0](prototype/v0/) implements local names, settings, a selectable seven-topic orientation and a five-item destination display. Names do not authenticate users. Some state is shared across names, tone selection has limited effect, destination actions are incomplete and the footer still fades despite a later owner instruction. Reset clears session storage and attempts to expire readable cookies as well as clearing prototype keys. [Historical comparisons](historical/verify.py) reproduce the current prototype HTML, CSS and JavaScript from retained backups and proposed edits. They also identify a duplicated stylesheet section at line 257. The application files remain unchanged.

## Direction and outstanding work

The purpose expanded from project descriptions and accessibility outreach to helping visitors understand relationships, maturity and evidence at their chosen depth. In November the owner rejected the complex explorer as the immediate introduction. Later work revisits optional spatial navigation, evidence-linked project records, explicit publication controls and adaptive explanations. Keep verified facts independent of presentation. The working mode selections and foundation proof are historical directions. Their production scope needs confirmation after the later change in direction.

The owner wanted visitors to compare the original portfolio, the translAItor revision and the experimental interface, with a warning that active work could change or break. The recovered versions are local evidence. The site offers no such comparison. The owner also wanted failures acknowledged and visitors invited to describe what happened. The prototype silently falls back to empty lists on two storage errors. The [June discussion](historical/README.md) preserves the original direction and the shorter transfer into website design. The later production scope remains open.

The owner endorsed showing selected progress from an internally useful system while withholding sensitive material. The site presents written project summaries and reported milestones. An automatic public progress feed remains a historical idea. The [disclosure records](historical/disclosure.jsonl) at 91–97 trace the proposal, response and privacy limits.

The owner proposed a space for selected free tools and rejected a blanket claim that all offerings would be free. The owner also wanted an explanation of The Human Capability Project before referring supporters here, then deferred that project’s inclusion. A dedicated CKF page and incoming link were assistant suggestions. None of those destinations appear in the maintained site. See the [public profile and referral evidence](docs/recovery/reconciliation_2026-12-12.md#professional-presence-and-attribution--6a3442ce-records-136).

The [recovery index](historical/README.md) now covers the original portfolio with all nine linked pages, the v2 files, two later homepage variants and the site edits reproduced against Git. A separate [commit record](docs/recovery/legacy_recoveries.tsv) tracks earlier documentation recoveries.

Four screenshots supplied June 12 show a historical splash page and a translAItor page at `/home`. The latter shows “Under Construction” above eight participation options. The notice matches a proposed edit. The exact source of that rendered version remains unidentified. See the [comparison](docs/recovery/reconciliation_2026-12-12.md#june-12-website-evidence) and [attachment hashes](docs/recovery/website_attachments.tsv).

**Attribution correction.** The [historical translAItor profile](docs/project-profiles/translaitor_phase1_website_profile_historical.md) describes the Phase 1 technical and UX answers as direct user answers. The owner supplied text drawn from earlier assistant replies. See [initiative history](historical/initiative_history.jsonl) records 1–2 and 61, 63. The owner explicitly confirmed the public hierarchy. Treat the detailed tablet and latency proposals as design history pending separate evidence of acceptance or implementation.

The [evidence record](docs/recovery/reconciliation_2026-12-12.md) distinguishes requirements from proposals and lists missing versions, coverage and review risks. Continue the outstanding source review and privacy assessment before requesting migration approval. No new features or remote changes are part of this checkpoint.


## Historical recovery update — 2026-12-13

Recovered 42 original conversation export files from the repository's pre-existing Git history into `historical/conversations/`. These comprise 21 Markdown and 21 raw JSON files representing 20 distinct conversation IDs, including an alternate export pair.

All 42 recovered files passed SHA-256 comparison against their original Git blobs. No mismatches or missing files were reported.

The centralized historical archive now occupies approximately 16 MB. The archive includes original website versions, conversation exports, derived historical records, provenance indexes, recovery ledgers and verification tooling.

Current-account exports remain local in `extracted_chats/` and are ignored for future commits. Historical reconciliation remains in progress. Public distribution of personal conversation material requires separate publication review.
