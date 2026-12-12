# Website Content Extraction Framework — Tiered Historical Requirements

## Source and status

Recovered from `extracted_chats/Content Extraction Request_6a279bb5-cc8c-83e8-9e08-32a20f76f29a.md`, especially the user's explicit extraction criteria and final output format.

The tiered framework below records the user's requirements for extracting website-relevant material from project conversations. The repository already contains `docs/templates/canonical_website_project_extraction_template.md`, which overlaps with this framework. This recovery preserves the source hierarchy and adds no new project facts. Review the two documents together before deciding whether the canonical template should be revised or replaced.

**Authority distinction:** The criteria and exclusions below were directly specified by the user in the source conversation. Assistant-generated project summaries elsewhere in that conversation are examples, not automatically verified canonical project records.

---

## 1. Source fidelity and extraction discipline

For each extraction:
- Use the supplied source conversation as the source of truth for that extraction.
- Do not compare against assistant memory or silently import information from other projects.
- Do not fill gaps or correct the project based on outside assumptions.
- Separate project facts from assistant commentary.
- Distinguish direct statements, clearly supported implications, and information absent from the source.
- Discard assistant recommendations, speculation, grant/patent advice, comparisons, and future brainstorming unless the user explicitly adopted them as part of the project.
- Preserve historical uncertainty and distinguish temporary decisions from durable decisions.

This is an extraction task, not a redesign task. The output should identify the material that belongs on the website and the information that should remain internal.

## 2. Tier 1 — Essential website information

This is the highest-priority information the website needs.

### Purpose
What problem is the project trying to solve? Examples given by the user included communication barriers, evidence integrity, AI diagnostics, and governance challenges.

### Mission
Why does the project exist? This is the reason for its existence, not merely a description of what it does.

### Principles
Identify principles that recur, such as transparency, honesty, agency, human oversight, auditability, and participant-centered design. The user noted that these principles belong throughout the website.

### Core concepts
Identify ideas that recur and may support shared Vision or Research content. Examples included AI amplifies intent, human validation, continuity, governance, modularity, and specialization.

### Relationship to the ecosystem
Explain how the project connects to the wider ecosystem and why it is not an isolated project.

## 3. Tier 2 — Architecture information

Important conceptual architecture, not source code, schemas, or class names.

### High-level architecture
Describe the conceptual arrangement and how the system works. Examples given included human validation of outputs, evidence remaining attached to claims, and specialized nodes performing distinct roles.

### Major components
Identify the major functional or conceptual pieces. Illustrative component examples in the source included participant processing, candidate outputs, human validation, evidence analysis, evidence collection, identity resolution, quality assessment, and human review.

### Infrastructure philosophy
Look for modularity, specialization, resilience, local-first capability, and human oversight.

## 4. Tier 3 — Evidence and credibility

Information that demonstrates the seriousness and actual progress of the work.

### Milestones
Examples included a first prototype, a completed testing framework, or operational infrastructure. Only include milestones supported by the source evidence.

### Current status
Distinguish what is complete, experimental, and conceptual.

### Development progression
Preserve important discoveries, architectural changes, and key decisions. Do not elevate temporary or superseded decisions into current state.

## 5. Tier 4 — Research content

Material that may become website articles or broader research content.

### Recurring questions
Examples included:
- Can continuity fail when alignment succeeds?
- What is amplified by AI?
- How should human oversight operate?

### Frameworks
Capture conceptual models and the thinking behind implementation, not code or implementation detail.

### Cross-domain insights
Preserve relevant observations beyond AI, including environmental, governance, and system-behavior observations, where they reveal broader principles or worldview.

## 6. Tier 5 — Personal story

Extract sparingly and only where personal context explains motivation. Examples included why transparency, agency, or governance became important and why the user began exploring AI.

Do not turn the website into a memoir. Avoid collecting every life event, hardship, or anecdote.

## 7. What to ignore by default

Unless a detail is necessary to explain architecture or substantiate a claim, usually exclude:
- Detailed code.
- File structures.
- Class names.
- Implementation churn, such as a temporary version-specific field change.
- Temporary decisions later reversed.
- Debugging details.

The distinction is between public understanding and internal implementation history. Do not discard evidence needed to substantiate a public status claim merely because it is technical.

## 8. Required final project record

For every project, the requested final output structure is:

1. Project Name
2. Purpose
3. Mission
4. Problem Addressed
5. Why It Matters
6. Core Principles
7. Architecture Overview
8. Relationship to Ecosystem
9. Current Status
10. Key Milestones
11. Future Direction
12. Website-Worthy Concepts
13. Suggested Public Terminology
14. Information to Exclude

The source also established the importance of explicitly identifying what should not be published, so the website does not overwhelm visitors with unnecessary internal detail.

## 9. Relationship to the existing repository template

The current `docs/templates/canonical_website_project_extraction_template.md` already covers most of the requested final project record, historical fidelity, exclusion criteria, public-facing language, source/confidence notes, and website placement.

This historical recovery makes the tier hierarchy explicit:
- Essential project identity and ecosystem context.
- Conceptual architecture and infrastructure philosophy.
- Evidence, credibility, and development progression.
- Research and cross-domain concepts.
- Carefully limited personal motivation.

The existing template should be assessed against these source requirements before being treated as a complete implementation of the user's requested extraction method.
