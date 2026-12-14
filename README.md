# blaineai.me

[blAIne](https://blaineai.me/) introduces the ecosystem, explains its principles and describes projects at different stages of development. The website is maintained separately from the systems it describes.

## Preview the website

From the repository root, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [the local site](http://127.0.0.1:8000/). The opening leads to the introduction and projects pages. These pages share CSS, a small navigation and transition script, and an SVG favicon. No build step is required. Serve only `site/`.

## Repository guide

- [PROJECT_STATUS.md](PROJECT_STATUS.md) describes verified behavior, limitations, historical direction and the pending review.
- [prototype](prototype/PROTOTYPE_CHARTER.md) contains the separate interactive experiment and its backups. Use an isolated browser profile and origin for experiments. Reset can clear session storage and accessible cookies.
- [planning](planning/) preserves early direction and the content inventory. [docs](docs/) and [content](content/) include historical proposals, handoffs, implementation requests and draft public copy. Check provenance and acceptance before reuse.
- [historical](historical/README.md) contains recovered website versions, excerpts and a read-only verifier. [Reconciliation records](docs/recovery/reconciliation_2026-12-12.md) track evidence and open questions.

The previous account's central export stays outside the project. Local current-account exports in `extracted_chats/` are ignored. Older commits still contain transcripts. Review the publication risks before distributing any clone or history.
