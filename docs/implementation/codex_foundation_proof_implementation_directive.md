# Codex Foundation Proof Implementation Directive

Proceed with the first implementation batch for blaineai.me.

The two mode taxonomies are now approved as the working system:

Intellectual modes:
1. Orientation
2. Foundation
3. Working Model — default
4. Technical Depth
5. Full Depth

Personality modes:
1. Professional — default
2. Conversational
3. Direct
4. Analytical
5. Playful

These names and definitions should be recorded as architectural decisions, but this batch must not yet build the complete mode-variation system.

Implement only the FOUNDATION PROOF described below.

AUTHORITATIVE REQUIREMENTS

- The existing approved splash/initialization experience must be preserved exactly in appearance, behavior, timing, accessibility, session behavior, URL overrides, and no-JavaScript behavior.
- The splash initializes blAIne itself, not any individual project.
- The post-splash site will ultimately be a spatial ecosystem resembling a navigable 3D filesystem.
- A semantic conventional interface and the spatial interface must consume the same underlying ecosystem data.
- The ecosystem is both:
  1. A hierarchy for stable orientation.
  2. A typed relationship graph for associative exploration.
- There must eventually be no informational dead ends.
- Content is authored from maximum fidelity downward:
  1. Canonical structured factual record
  2. Full Depth master explanation
  3. Curated lower intellectual adaptations
  4. Personality presentation
  5. Conventional or spatial rendering
- Personality must never alter facts, claims, evidence, certainty, status, limitations, permissions, controls, or relationships.
- Do not use runtime AI rewriting.
- Do not repair, replace, delete, or otherwise manipulate the masked Git metadata.
- Do not commit or push.

IMPLEMENTATION SCOPE

1. Preserve and protect the approved splash

- Record its current files, behavior, timing, accessibility behavior, sessionStorage behavior, URL overrides, direct-hash behavior, and no-JavaScript behavior.
- Add practical regression checks for these requirements where possible.
- Do not visually redesign or retime it.
- If framework integration requires moving code, demonstrate that observable behavior remains unchanged.

2. Establish Astro as the static-generation foundation

- Introduce the smallest maintainable Astro configuration needed for this proof.
- Preserve progressive enhancement.
- Generated semantic content must remain useful without client-side JavaScript.
- Avoid unnecessary dependencies, UI frameworks, component libraries, analytics, authentication, databases, CMS products, or deployment changes.
- Document local development, build, preview, and verification commands.

3. Define the initial ecosystem content model

Create a clear, validated schema for:

- Entities
- Entity types
- Stable identifiers and URLs
- Hierarchical parent/child placement
- Typed relationships
- Canonical claims
- Evidence and provenance
- Status
- Limitations and uncertainty
- Human decisions, permissions, and controls
- Dependencies
- Development history
- Full Depth explanation
- Intellectual adaptations
- Personality presentation metadata

The schema must support future projects, research, evidence, policies, systems, infrastructure, concepts, limitations, history, and open questions.

Do not prematurely author separate copies for every personality × intellectual combination.

4. Create one representative ecosystem entity

Use the blAIne ecosystem core itself as the representative entity unless repository evidence demonstrates a better foundational choice.

Build its canonical record and Full Depth explanation strictly from verified repository documentation and approved requirements. Do not invent unsupported claims or pretend unfinished systems already exist.

Clearly distinguish:

- Current reality
- Approved design
- Planned capability
- Open question
- Limitation

Include evidence/provenance references back to the appropriate repository documents.

Do not create the four lower intellectual adaptations yet beyond schema-valid placeholders or explicit “not authored” state. Do not fabricate simplified content merely to fill the schema.

5. Generate one semantic conventional page

From the representative entity’s shared data, generate an accessible page with:

- Stable direct URL
- Clear current location
- Full Depth explanation
- Claims, evidence, status, limitations, controls, and relationships
- Return to ecosystem core
- Related destinations when real relationships exist
- Graceful behavior without JavaScript
- Appropriate semantic HTML and keyboard accessibility

This is a structural proof, not a final visual redesign.

6. Generate graph data from the same source

Produce the hierarchy and typed relationship data needed by future conventional navigation, search, contextual pathways, and spatial rendering.

The generated graph must not become a second manually maintained source of truth.

Add validation for:

- Missing entity targets
- Duplicate stable IDs
- Invalid relationship types
- Broken parent references
- Broken evidence references
- Missing required status/limitation fields
- Intellectual adaptations claiming coverage of nonexistent canonical claims

7. Create a minimal spatial proof

Create the smallest useful spatial/WebGL proof demonstrating that the representative entity and any verified connected entities can be rendered from the same graph data.

Requirements:

- Lazy-load the spatial layer after the semantic interface is available.
- It must not block the approved splash.
- It must not replace the conventional page.
- Provide a clear conventional/spatial view switch.
- Respect reduced-motion preferences.
- Fail cleanly when WebGL or JavaScript is unavailable.
- Use restrained depth/navigation to prove the architecture, not to establish final art direction.
- Avoid decorative 3D that is disconnected from the entity relationships.
- If Three.js is used, justify it and keep the implementation isolated.

8. Record the approved mode architecture

Document the five intellectual modes and five personality modes, their defaults, authoring order, allowed effects, and prohibited factual changes.

Also record:

- “Dive Deeper” and “Explain More Simply” are future local overrides.
- A local depth change must not silently alter the visitor’s site-wide preference.
- Full Depth is authored before lower-depth adaptations.
- The structured factual record remains authoritative even over the Full Depth narrative.

Do not implement the complete mode controls or all 25 combinations in this batch.

VERIFICATION

Run and report:

- Dependency installation outcome
- Astro development/build verification
- Schema and relationship validation
- Automated tests
- Accessibility checks that are practical locally
- No-JavaScript semantic-page verification
- Reduced-motion verification
- Splash regression verification
- Direct URL verification
- Spatial-layer fallback verification
- Final changed-file inventory

Before finishing, inspect the resulting build output and ensure no repository paths, private machine paths, secrets, or development-only information are exposed publicly.

DELIVERABLE

When finished, report:

1. What was implemented
2. Every file added or changed
3. How the approved splash was preserved and verified
4. The resulting content schema
5. The representative entity and the repository evidence used
6. How conventional and spatial views consume the same source
7. Test and build results
8. Known limitations
9. Anything that could not be verified
10. The smallest recommended next batch

Do not expand into full content production, complete mode implementation, final 3D art direction, authentication, analytics, deployment, or unrelated projects.
