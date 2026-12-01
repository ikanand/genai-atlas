# Status

Last updated: 2026-12-01

## Done
- Plan, layers and roadmap (`PLAN.md`).
- Curriculum: 21 modules, 212 topics, 767 sub-topics, 40 papers (`data/curriculum.json`).
- Interactive plan and outline page (`docs/plan.html`).
- Design direction, tokens, icons and motion guides (`design/`, `docs/*.md`).
- Agent setup: `AGENTS.md`, `CLAUDE.md`, Copilot instructions, three skills.
- **Reference lesson v3: Embedding** (`docs/lesson-embedding.html`): 4 stations, one embedding table (ID + token + vector), no desktop zoom, warm theme, IBM Plex fonts.

## In progress
- Review of lesson v2 and outline by the project owner.

## Next (in order)
1. Lock the lesson template after review; extract the scene engine into a shared script (`lib/scene.js`).
2. Phase 1: site framework (Next.js + MDX via Fumadocs), home map, module pages, stub pages for all topics, `llms.txt`, `.md` copies.
3. Chapter by chapter, Beginner topics first: 00 Start here, 01 Foundations, ...
4. Interactive demos (tokenizer, sampling, HNSW walk, RRF merge, agent loop, MCP handshake).
5. Layer 2: provider and product pages. Layer 3: Data Engineering, ML/MLOps.

## Lesson tracker
| Module | Topic | Lesson | Notes |
|---|---|---|---|
| 01 Foundations | Embedding | v3 prototype | awaiting review |
| all others | | not started | |

## Open questions
- Topics marked `verify` need sources: Decision models (Jev), Contrastive LMs, Forkable agent runs.
