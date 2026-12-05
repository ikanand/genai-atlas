# Status

Last updated: 2026-12-01

## Done
- Plan, layers and roadmap (`PLAN.md`).
- Curriculum v4: 7 parts, 24 chapters, 261 lessons (added Web and API basics, Backend for AI apps and ~40 topics from the owner's topic lists; see `docs/coverage.md`) (`data/curriculum.json`). Basics and the API come first; agents before RAG; embeddings moved to "Under the hood".
- Interactive plan and outline page (`docs/plan.html`).
- Design direction, tokens, icons and motion guides (`design/`, `docs/*.md`).
- Agent setup: `AGENTS.md`, `CLAUDE.md`, Copilot instructions, three skills.
- **Reference lesson v4: Embedding** (`docs/lesson-embedding.html`): progressive story (problem → idea → inside the model → rows → traits → compare → sentence vector → problem solved).

- Reference study of designed-to-scale lessons (`docs/reference-analysis.md`) and a `system-design-lesson` skill.

## In progress
- Verified: all 82 built lessons load with no page errors at 1280px and 390px (FAST check). Fact-check reports for chapters 00-08 are in `docs/factcheck/`; chapters 09-12 built but not yet fact-checked.
- Restructure for beginners (curriculum v5): new Welcome chapter (What is generative AI?, How this course works: to build), Architect practice and Reference parts moved to the end, Jargon map moved after Context and memory. Fact-check pass over built lessons (`docs/factcheck/`).
- Lesson build: all 263 lessons are built (every chapter 00-23). All 263 pages load with no page errors at 1280px and 390px (FAST check). Chapters 09-23 are NOT yet fact-checked: many non-arXiv sources (OWASP, RFCs, vendor docs, MDN, NIST) could not be fetched when the lessons were written, and the MCP, A2A, Jev and Contrastive LM lessons carry verify notes. The later lessons (chapters 22-23) use simpler, less varied scenes.
- Chapter 01 LLM basics: first 3 lessons built with the new pipeline (`lessons/*.json|js` + `scripts/build_lessons.py` -> `docs/lessons/*.html`); owner review pending.
- Review of lesson v2 and outline by the project owner.

## Next (in order)
1. Lock the lesson template after review; extract the scene engine into a shared script (`lib/scene.js`).
2. Phase 1: site framework (Next.js + MDX via Fumadocs), home map, module pages, stub pages for all topics, `llms.txt`, `.md` copies.
3. Chapter by chapter in course order: 01 LLM basics (What an LLM is, knowledge cutoff, ...), 02 Calling an LLM (OpenAI-compatible request and response), 03 Inputs that shape the output, ...
4. Interactive demos (tokenizer, sampling, HNSW walk, RRF merge, agent loop, MCP handshake).
5. Layer 2: provider and product pages. Layer 3: Data Engineering, ML/MLOps.

## Lesson tracker
| Module | Topic | Lesson | Notes |
|---|---|---|---|
| 08 Under the hood | Embedding | v4 prototype | awaiting review |
| 08 Under the hood | Transformer | v1 prototype (`docs/lesson-transformer.html`) | awaiting review |
| 01 LLM basics | What an LLM is, How an LLM generates text, Token | draft (`docs/lessons/`) | awaiting review of first 3 |
| all others | | not started | |

## Future features (noted)
- System design lessons with Azure/AWS/GCP variants.
- Book explainers (per-chapter coverage and main points).
- Voice narration. MCP server and `llms.txt`.

## Open questions
- Topics marked `verify` need sources: Decision models (Jev), Contrastive LMs, Forkable agent runs.
