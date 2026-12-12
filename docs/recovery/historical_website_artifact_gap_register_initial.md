# blaineai.me Historical Artifact Gap Register — Updated Findings

## Scope

This register records website-related artifacts explicitly named, proposed, or identified in the reviewed historical conversations and checks whether corresponding files are present in the current GitHub repository tree.

Repository: `blainesmith33/blaineai.me_website`

Assessment basis: current GitHub tree inspected during the December 11, 2026 historical recovery session, plus the cited extracted conversations.

**Important limitation:** “Not found” means no matching artifact was located in this repository tree. It does not establish that a file never existed, was not created in another repository, or is not present on a local drive. Local storage has not been searched in this assessment.

## 1. Explicitly named historical files — intentionally out of scope

| Candidate artifact | Historical context | Current disposition |
|---|---|---|
| `private_showcase_experience_blueprint_v1.md` | Private showcase / personal fundraising effort intended to seek support from friends | **Intentionally out of scope.** User confirmed this was a friends-focused fundraising project and is not needed for the current website recovery. Do not search for, recreate, or track as outstanding. |
| `private_showcase_experience_blueprint_v1.1.md` | Revision of the same private showcase / fundraising effort | **Intentionally out of scope.** Same disposition; no recovery work required. |

These two files are not active artifact gaps and must not reappear in future outstanding-work summaries.

## 2. Proposed deliverables not found as completed artifacts

| Candidate deliverable | Historical evidence | Finding | Classification |
|---|---|---|---|
| Broader blaineai.me Experience Charter | `Blaineai.me Project Evolution`, lines 4478–4513 | A prototype-specific charter exists at `prototype/PROTOTYPE_CHARTER.md`. The broader ecosystem experience charter discussed in the historical conversation was not identified as a completed standalone artifact in the reviewed repository tree. | Proposed broader deliverable; distinguish from existing prototype charter |
| Canonical project-registry data model/schema | `Blaineai.me Project Evolution`, lines 5628–5938 | No dedicated registry schema file found in the current GitHub tree. | Proposed, not evidenced as created |
| Formal spatial navigation-action contract | `Blaineai.me Project Evolution (1)`, lines 384–580 | Natural-language-to-structured-navigation actions described, but no formal action schema or validation contract found. | Conceptual requirement; specification unresolved |
| Governed public knowledge-layer specification | Same conversation, lines 384–580 | Public/private separation, approved metadata, evidence, relationships and publication permissions described, but no complete technical specification found. | Conceptual architecture; specification unresolved |
| Formal source/provenance and relationship verification model for spatial graph | Same conversation, lines 233–314 and 580–867 | Meaningful relationships and evidence-backed connections required; canonical verification/versioning model not located. | Conceptual requirement; design unresolved |

These are not necessarily failures to create documents: several were presented as recommended next steps rather than user-approved deliverables. They are recorded here to prevent a proposal from being mistaken for a completed artifact.

## 3. Historical attachment-only source candidates

The raw JSON attachment metadata identifies two historical website source-code bundles that are not present under their original filenames in the current repository tree:

- From `BlaineAI Website Project`: `home.html`, `index.html`, `script.js`, and `styles.css`.
- From `Website Redesign Planning`: `home_v2.html`, `index_v2.html`, `README_v2.md`, `script_v2.js`, and `styles_v2.css`.

Their original bytes were not available through the raw JSON archives or the Library surfaces inspected in this recovery. A code-search pass across all 43 repositories accessible to the connected GitHub account found no matches for `home.html`, `home_v2.html`, `index_v2.html`, `script_v2.js`, or `styles_v2.css`. The current `site/` and `prototype/v0/` files are not proven equivalents; the recorded sizes already show that the similarly named `index.html`, `script.js`, and `styles.css` files differ from the attachments. These nine attachment-only files remain unresolved historical source-artifact candidates. Do not recreate them from current files or assume they were committed elsewhere. See `historical_chat_attachment_inventory_2026-12-11.md`.

## 4. Project content-extraction gaps carried forward from historical hand-offs

The historical website-content hand-off lists several extraction items as completed or pending. The current repository tree does not contain matching standalone project profiles or charter documents for the following:

| Item | Historical evidence | Current repository finding | Disposition |
|---|---|---|---|
| ALIP website profile | `Website Revision Strategy` master hand-off lists ALIP among completed extractions; the later translAItor hand-off gives only a short ALIP description | No standalone ALIP project profile found. The translAItor hand-off and social-post ideas file are not a full ALIP extraction. | Locate the original ALIP extraction or source chat; do not invent a full profile from the short hand-off description. |
| Human Capability Project website profile | `Website Architecture Revelations` contains a detailed HCP hand-off; the ecosystem hand-off identifies it as the research/philosophical foundation | The HCP hand-off exists at `docs/ecosystem/human_capability_project_handoff_v1.md`, but no separate standardized five-tier project profile was found. | Use the existing hand-off as source material for a future profile; do not create a second hand-off. |
| Legal Reasoning Infrastructure profile | `Website Revision Strategy` master hand-off lists Legal Reasoning Infrastructure (working title) among completed extractions | No matching standalone project profile found in the current website repository tree. | Locate the original extraction or source project repository before creating a profile. |
| Desert Agriculture Platform profile | `Website Revision Strategy` master hand-off lists Desert Agriculture Platform (working title) among completed extractions | No matching standalone project profile found in the current website repository tree. | Locate the original extraction or source project repository before creating a profile. |
| Minstitution extraction | Same master hand-off lists Minstitution as pending | No Minstitution extraction or profile found among the 20 website-related conversation exports or current project-profile files. | Pending source discovery/extraction. |
| blAIne Ecosystem Charter | Same master hand-off lists ecosystem charter extraction as pending | A historical ecosystem architecture proposal and a prototype-specific charter exist, but no umbrella blAIne Ecosystem Charter was found. | Distinguish the existing architecture proposal and prototype charter from the missing umbrella charter. |
| Grant / Organization Structure | Same master hand-off lists grant/nonprofit structure extraction as pending; a separate `Grant Org Project Index` conversation exists | The index conversation establishes the workstream, but no completed grant/organization profile or institutional-structure hand-off was found in this repository. | Pending source discovery/extraction; do not convert the index into an approved organizational design. |

These are content-recovery gaps, not authorization to create new project definitions. The original source material may exist in other project repositories, Library files, or local storage not inspected here.

## 5. Historical implementation directives not reflected in the current committed prototype

### Persistent Transparency · Honesty · Agency footer

The `Onboarding Architecture Refinement` conversation records a direct user requirement that the principles footer remain visible throughout the onboarding/orientation experience. The final command proposed in that conversation changes `showChoices()` so it removes the `covered` class and changes `.principles-footer.covered` from `opacity: 0` to `opacity: 1` with no transition (source conversation lines 332–954; final proposed patch at the end of the chat).

The current committed `prototype/v0/` files still contain the pre-fix behavior:

- `prototype/v0/script.js` adds the `covered` class in `showChoices()` (line 281).
- `prototype/v0/styles.css` defines `.principles-footer.covered { opacity: 0; ... }` (lines 611–613).

The source chat ends immediately after the proposed Python patch; it contains no user-reported execution result. The current repository therefore provides no evidence that this requested change was applied. This is a confirmed mismatch between the historical desired behavior and the current committed prototype, not authorization to modify it during this recovery task.

## 6. Related artifacts already recovered or present

The following relevant records do exist in the repository and should not be recreated under new names:

- `prototype/PROTOTYPE_CHARTER.md` — existing charter for the experimental prototype. It is not automatically the broader ecosystem Experience Charter.
- `docs/architecture/project_registry_github_inspection_and_reconciliation_architecture_historical.md` — recovers the project registry, project inspection, publication controls, and repository/README reconciliation architecture.
- `docs/architecture/spatial_knowledge_environment_and_ai_navigation_historical.md` — recovers spatial navigation, AI-directed travel, and the governed knowledge/provider separation.
- `docs/templates/canonical_website_project_extraction_template.md` — existing canonical extraction template.
- `docs/templates/website_content_extraction_framework_tiered_historical.md` — recovers the user's explicit five-tier extraction hierarchy.
- `docs/implementation/codex_foundation_proof_implementation_directive.md` — records the approved working intellectual and personality mode taxonomies for the foundation proof; these should not be mistaken for a completed site-wide mode implementation.
- `docs/codex/blaineme_repository_audit_and_spatial_reconciliation_prompts_historical.md` — existing historical Codex audit/reconciliation prompts.
- `docs/hand-offs/website_prototype_v0_orientation_hub_persistent_settings_handoff_historical.md` — recovered in the current continuation; preserves a distinct prototype state with selectable orientation, persistent settings, and separate system/conversation channels.
- `docs/project-profiles/ai_beast_exosystem_website_content_extraction_historical.md` — recovered from the AI Beast Exosystem extraction; explicitly marked as historical and qualified for later hAiV naming evolution.
- `docs/ecosystem/translaitor_public_initiative_architecture_handoff_historical.md` — earlier existing translAItor/blAIne public initiative hand-off.
- `docs/hand-offs/translaitor_blaine_public_initiative_architecture_handoff_historical.md` — later continuation hand-off recovered from the website-project conversation; cross-project hand-off, not a current technical or participant-consent confirmation.
- `docs/ecosystem/blaineai_me_project_handoff_v1.md` — existing Version 1.0 website-project hand-off from the Website Architecture Revelations conversation.
- `content/orientation/blaineme_visitor_introduction_opening_copy_historical_drafts.md` — recovers four original visitor-introduction writing blocks, including the later optional-narration revision.
- `docs/hand-offs/peis_multi_agent_environment_historical_final_handoff.md` — recovers the PEIS multi-agent/Open WebUI hand-off pasted into a website extraction chat; includes a caution about later corrections in the same source conversation.
- `docs/ecosystem/buy_me_a_coffee_project_handoff_v1.md` — recovers the sibling ecosystem hand-off for participation and sustainability.
- `docs/ecosystem/human_capability_project_handoff_v1.md` — recovers the sibling ecosystem hand-off for the Human Capability Project.
- `docs/ecosystem/linkedin_project_handoff_v1.md` — recovers the sibling ecosystem hand-off for LinkedIn's discovery and context role.
- `content/social/blaineme_ecosystem_linkedin_project_description_historical.md` — recovers the separate LinkedIn project-page description writing block 47291.
- `docs/research/cics_initial_repository_and_rag_assessment_codex_task_historical.md` — recovers the complete read-only CICS state-assessment prompt proposed as a prerequisite to the website's later CICS-powered historical research.
- `docs/research/codex_historical_website_reconstruction_task_partial.md` — preserves an incomplete website-archive reconstruction prompt. The original ends mid-path in both Markdown and raw JSON; it must not be executed or silently completed.

## 7. Recovery rules

1. The two private-showcase fundraising blueprints are intentionally excluded; do not search for or recreate them.
2. Do not turn proposed deliverables into authoritative specifications without checking for later decisions and obtaining any required approval.
3. Do not infer implementation from a design document or from a historical hand-off.
4. Preserve the difference between a missing file in this repository, a proposal that was never completed, and a file that may exist elsewhere.
5. When local storage is searched for any other in-scope original, record the exact search roots and results. Do not assume historical filesystem paths are current.

## 8. Next useful recovery step

The next major historical-reconstruction task is to search the user's full OpenAI export at the historically supplied location `/run/media/deck/WD5T/data_archive/chat_exports/` for all website-related work, not just the 20 selected conversation exports currently stored in this repository. The source conversation described an 880-conversation archive, but that count and current path have not been independently verified in this session, and no local-drive scan has been performed.

The full-export reconstruction should:

- Identify relevant conversations by content, not title alone.
- Preserve conversation IDs, timestamps, active/alternate branches, and source provenance.
- Find website discussions embedded in project, architecture, governance, prototype, GitHub, and AI-navigation conversations.
- Identify original documents, code, screenshots, and other attachments.
- Compare recovered requirements and artifacts against this repository without duplicating or overwriting existing work.
- Keep the two private-showcase fundraising blueprints excluded, as directed by the user.

Until the local archive is accessible, continue source-faithful review of the 20 selected exports and retain the attachment-only code files and project-profile gaps as unresolved.

Do not create the proposed broader Experience Charter, project-registry schema, navigation-action contract, or knowledge-layer specification as a substitute for locating historical originals. If no original is found, retain the gap as unresolved until the user explicitly authorizes new design work.

## 9. Follow-up writing-block and hand-off coverage review — 2026-12-11

A follow-up targeted review enumerated all 21 Markdown exports under `extracted_chats/`, checked writing-block delimiters and hand-off markers, and cross-checked the identified artifacts against the repository tree. The coverage report is `historical_website_writing_block_and_handoff_coverage_2026-12-11.md`.

**Finding:** Within the targeted review scope, all identified standalone writing blocks, Codex prompts, hand-offs, and project-content extractions have corresponding repository records. This pass found no additional missing standalone writing-block document to recreate.

This does not close the separately documented source-attachment gaps or unresolved project-profile and architecture-specification gaps. The coverage review is targeted, not a claim of exhaustive line-by-line semantic review of all Markdown and raw JSON content.
