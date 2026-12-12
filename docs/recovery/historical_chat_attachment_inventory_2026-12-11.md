# Historical Website Conversation Attachment Inventory — 2026-12-11

## Scope and method

The 20 raw JSON archives under `extracted_chats/` were inspected for message-level `metadata.attachments` entries. This is an inventory of attachment references and metadata, not a recovery of the attached bytes.

- 20 raw JSON conversation archives inspected.
- 115 attachment references recorded.
- One repeated reference in the Website Ecosystem Review archive points to the same PNG attachment ID twice; therefore the count includes one duplicate reference.
- The raw JSON archives preserve attachment names, file IDs, sizes, and sometimes MIME types or Library IDs. They do not contain the original attachment bytes.
- A Library search scoped to the historical attachment file IDs returned no results. A Library filename listing for HTML, JavaScript, and CSS files also returned no results. A code-search pass across all 43 repositories accessible to the connected GitHub account found no matches for the versioned filenames `home_v2.html`, `index_v2.html`, `script_v2.js`, `styles_v2.css`, or the original `home.html`. The current website repository does contain files named `index.html`, `script.js`, and `styles.css`, but their recorded sizes differ from the attached files, so they are not established as the same artifacts. This does not establish that the originals do not exist on local drives or in the original conversations; it means their bytes were not available through the inspected repository or Library surfaces during this recovery.

## Conversation inventory

| Extracted conversation | Attachment references | Named non-image files / notable contents |
|---|---:|---|
| BlaineAI Website Project | 6 | `Pasted text.txt` (2); `home.html`, `index.html`, `script.js`, `styles.css` |
| Blaineai.me Project Evolution (1) | 0 | None |
| Blaineai.me Project Evolution | 6 | Six `Pasted text.txt` source documents |
| CICS Knowledge Continuity | 1 | `Pasted text.txt` |
| Codex Integration for blAIne | 3 | `Pasted text.txt`, `Pasted text(1).txt`, one PNG screenshot |
| Content Extraction Request | 12 | `3-8ths_Security_Bolts_Types.txt`; `AI_Cluster_Communication_RAG.txt`; `AI_Cluster_File_Creation(1).txt`; `AI_Governance_Ecosystem.txt`; `Ambition_and_Success_Odds.txt`; `Cluster_Fit_Evaluation.txt`; `Local_AI_Coding_Build.txt`; `Local_AI_RAG_Cluster.txt`; `RAG_System_Embedding_Test.txt`; `RAG_System_Handoff.txt`; `Verified_Infrastructure_Synthesis.txt`; `Voice_Interaction_Setup.txt` |
| Governance-enforced Infrastructure Operator | 4 | `S0a_Project_Index.txt`, `S0b_Project_Index.txt`, `S0c_Project_Index.txt`, `S0d_Project_Index.txt` |
| Grant Org Project Index | 0 | None |
| Inappropriate User Response | 2 | `Parts_and_Procurement_Canonical_Hardware_Definition_Chat.txt`; `brainstorming.txt` |
| Model Behavior Misalignment | 3 | Three PNG screenshots |
| Onboarding Architecture Refinement | 2 | One PNG screenshot; `Pasted text.txt` |
| PEIS Website Content Outline | 5 | Five `Pasted text` source files |
| TranslAItor Development Focus | 8 | Four `Pasted text.txt` files; one PNG and three JPEG images |
| Virtual Tabletop Orchestration | 2 | `Brainstorming_NarrAIator_Project.txt`; `NarrAIator_Project_Initialization.txt` |
| Website Architecture Revelations | 2 | One PNG screenshot; `Pasted text.txt` |
| Website Content Structuring | 1 | `conceptual_design_for_game_substrate.txt` |
| Website Ecosystem Review | 23 | Two `Pasted text.txt` files and 21 image references; one image reference is duplicated |
| Website Redesign Planning | 11 | Five website source files, one screenshot, and five additional PNG images |
| Website Revision Strategy | 5 | `AI_Attorney_RAG_System.txt`; `Pasted text.txt` (2); `Cannabis_Funding_Options.txt`; `Cannabis_Research_Design_Help.txt` |
| blAIne Website Development | 19 | Two `Pasted text.txt` files and 17 image references |

## Website source-code attachments that are not present as named files in this repository

Two historical code bundles are explicitly referenced in the raw JSON attachment metadata.

### Bundle A — BlaineAI Website Project

| Attachment | Recorded size |
|---|---:|
| `home.html` | 7,811 bytes |
| `index.html` | 615 bytes |
| `script.js` | 614 bytes |
| `styles.css` | 7,174 bytes |

### Bundle B — Website Redesign Planning

| Attachment | Recorded size |
|---|---:|
| `home_v2.html` | 5,274 bytes |
| `index_v2.html` | 1,770 bytes |
| `README_v2.md` | 239 bytes |
| `script_v2.js` | 1,161 bytes |
| `styles_v2.css` | 7,505 bytes |

The current repository contains `site/index.html`, `site/script.js`, `site/styles.css`, and the separate `prototype/v0/` implementation. The attachment metadata does not establish whether these uploaded bundles are identical to, predecessors of, or alternatives to the committed files. The original attachment bytes were not available for comparison in this recovery.

**Disposition:** Record these nine files as unresolved historical source-artifact candidates. Do not recreate them from filenames, infer their contents from current site files, or overwrite current files. If the originals are recovered from a local archive or source conversation, compare them before deciding whether they should be preserved in an archive directory.

## Other source-document attachments

The remaining text attachments appear to be source materials supplied to project-extraction conversations, rather than new website deliverables authored in those conversations. Examples include CICS/RAG research material, DAIDP project-index documents, PEIS source notes, NarrAIator brainstorming and initialization documents, AI Beast hardware/brainstorming material, and translAItor supporting material.

They are not copied into this repository by this inventory. Their original contents were not available from the raw JSON metadata alone. Their presence should not be mistaken for proof that the website repo is missing an implementation artifact; many are inputs to the extraction work or belong to other project repositories.

## Image attachments

The raw archives also reference numerous PNG/JPEG images, including screenshots and project/participant-related imagery. This inventory intentionally records only metadata-level presence. It does not reproduce, interpret, or republish those images. Any use in public website content requires source recovery, contextual review, and appropriate permission.

## Recovery rules

1. Attachment metadata is evidence that a file was attached to a historical message, not proof that the file was committed to GitHub.
2. Do not infer attachment contents from filenames.
3. Do not regenerate uploaded source files from current website files.
4. Do not publish participant images or other personal material based only on historical attachment metadata.
5. If the original bytes are found on local storage or through an authorized source, preserve them separately and compare hashes/content before deciding how to integrate them.
6. The nine website code files listed above remain unresolved until their original bytes can be inspected.

## Assessment result

The Markdown and raw JSON chat exports are not the entire historical artifact corpus: the raw JSON files contain references to additional uploaded documents, code files, and images. The next meaningful recovery step for the nine website source files is locating their original bytes, not guessing their contents or recreating them from the current repository.
