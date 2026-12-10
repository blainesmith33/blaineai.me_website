# blaineai.me — blAIne ecosystem interface

blaineai.me is the public-facing interface to the human-led blAIne ecosystem. Its purpose is to make the ecosystem's projects, research, infrastructure, principles and development evidence understandable and explorable without overstating capabilities or compromising human agency.

The long-term vision is an experiential environment, not merely a portfolio: visitors should be able to understand relationships between projects, explore supporting evidence, and choose how deeply to engage. Transparency, honesty and human agency are guiding principles.

## Current implementation

- `site/`: static opening, introduction and projects pages, shared CSS, JavaScript and favicon. Includes an opening transition, reduced-motion handling and responsive navigation.
- `prototype/v0/`: separate experimental guided orientation interface, with visitor identification, local continuity and preference controls explored in historical development. Historical backup variants are retained. This is not the production site.
- `planning/`: early website direction and content inventory.
- `prototype/PROTOTYPE_CHARTER.md`: experimental experience scope.
- `extracted_chats/`: historical design and decision evidence, including Markdown exports and raw JSON archives.
- [PROJECT_STATUS.md](PROJECT_STATUS.md): implementation status, limitations and intended direction.

## Architectural direction

Historical discussions propose a structured ecosystem registry backed by reconciled repository evidence, explicit publication approval, and shared factual records. Conventional semantic pages and an optional spatial relationship interface would consume the same data. Adaptive intellectual depth and personality modes would change presentation, not facts. CICS could support historical continuity and provenance without duplicating shared retrieval infrastructure.

A proposed Astro-based foundation would preserve the approved opening experience, direct URLs, accessibility, reduced-motion support and graceful fallback. These are future directions, not claims of implemented capabilities.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000. The experimental prototype can be served separately using `--directory prototype/v0`.

No tracked backend, Astro implementation, deployment configuration or automated test suite was identified in the reviewed baseline. Live domain deployment and runtime behavior have not been verified in this review.

## Continuity

Historical archives are evidence of evolving decisions, not automatic proof of implementation or approval. See the status document for the review boundary and remaining verification.
