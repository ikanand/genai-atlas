# GenAI Atlas: Project Plan (v2)

Open-source learning site for Generative AI engineering. Concepts first, vendor-neutral, every claim cited, every topic tagged Beginner / Intermediate / Advanced so readers can filter and start easy.

Single source of truth for topics: `data/curriculum.json` → `python3 scripts/gen_curriculum.py` regenerates `CURRICULUM.md`.

## 1. Three layers

| Layer | What | When |
|---|---|---|
| **1. Concepts** | 24 chapters, 261 lessons, 967 sub-topics, vendor-neutral. Explains What and How. | Now |
| **2. In practice** | Provider pages (OpenAI, Anthropic, Microsoft Foundry, AWS Bedrock, Google Vertex, Databricks), framework pages, vector-store products, observability tools, feature comparisons (e.g. fine-tuning by provider), reference architectures. | After layer 1 |
| **3. Tracks** | Data Engineering, ML and MLOps, cloud implementation guides (Azure, AWS, Databricks). | Later |

Why keep providers out of concept pages: provider features and names change fast (e.g. Azure AI Foundry became Microsoft Foundry and Azure AI Services became Foundry Tools; Claude 3 Haiku fine-tuning on Bedrock reached end of life in Sept 2026). Concept pages stay stable; each has an **"In practice"** slot that links to layer-2 pages, which carry a `last_reviewed` date.

## 2. Topic page template (the architect answer pattern)

| # | Section | Content |
|---|---|---|
| 1 | **What** | One line, plain words |
| 2 | **Picture it** | Analogy + one diagram |
| 3 | **How** | Mechanism step by step, as an interactive step-through diagram |
| 4 | **With what** | Generic tool categories; "In practice" tabs link to layer 2 |
| 5 | **Why / trade-offs** | When to use it, and the option you did not choose |
| 6 | **Risks and operations** | How it fails; how to secure, monitor and pay for it |
| 7 | **Architect answer** | A model 60-second spoken answer using the pattern above |
| 8 | **Interview questions** | Tagged by level, with collapsible answers |
| 9 | **Quick check** | 3 multiple-choice questions |
| 10 | **Papers and sources** | Key papers + official docs |
| 11 | **Related** | Previous, next, cross-links |

Beginner pages may stop at section 6; Intermediate and Advanced pages fill all 11.

## 3. Site structure

```
/                          Home: module map, level filter
/start-here                Answer pattern, jargon map, glossary
/genai/<module>            Module overview
/genai/<module>/<topic>    Topic page
/papers                    Key papers library (by year, module, level)
/radar                     Dated short posts on named tools and ideas (LLM Wiki, OKF, Graphify, Mem0…), each linked to its concept page
/practice/scenarios        Worked scenario answers
/practice/questions        Question bank by module and level
/in-practice/...           Layer 2 (later)
/data-eng, /ml             Layer 3 (later)
```

## 3a. Navigation (wiki-style, generated from frontmatter)

| Link type | Where | Source |
|---|---|---|
| Sidebar tree | Every page | Module → topic order in `curriculum.json` |
| Breadcrumbs | Top of page | Track › Module › Topic |
| Previous / Next | Bottom | Order within module, then next module |
| Prerequisites | Top ("Read first") | `prerequisites` in frontmatter |
| Inline term links | In text | `[[Embedding]]` wiki links, auto-resolved to topic URLs |
| Backlinks | Bottom ("Referenced by") | Built at compile time from all wiki links |
| Related | Bottom | `related` in frontmatter |
| Hover preview | On any internal link | Topic's one-line "What" |
| Level filter + search | Home, module pages, search | `level` tag |
| Papers ↔ topics | Both ways | `papers` list in `curriculum.json` |

Broken wiki links fail the CI build.

## 3b. Readable by LLMs and agents

**The content repo is itself an LLM Wiki / OKF bundle.** Karpathy's LLM Wiki pattern (Apr 2026) and Google's Open Knowledge Format v0.1 (Jun 2026) describe a folder of interlinked markdown files with YAML frontmatter, one concept per file, plus `index.md` and `log.md`. Our content follows that:

```
content/genai/
├── index.md                 catalog of all modules (progressive disclosure)
├── log.md                   append-only change log: "## [2026-12-01] add | Embedding"
├── 01-foundations/
│   ├── index.md
│   └── embedding.mdx        frontmatter: type: concept, title, description, level, tags, last_reviewed
└── ...
AGENTS.md                    schema: conventions for humans and agents editing the wiki
```

- Every page has `type` (concept, paper, scenario, radar), as OKF requires.
- Links are normal markdown links, so the pages form a graph (also drawn as a graph view on the site).
- **Lint** (from the LLM Wiki pattern) runs in CI: orphan pages, missing cross-links, broken links, pages past `last_reviewed`, contradictions flagged for review.

On top of that:

1. **Now (phase 1):** clean semantic HTML, one `<h1>` per page, frontmatter metadata, sitemap.xml.
2. **Phase 1:** `/llms.txt` index (llmstxt.org format) + `/llms-full.txt` (all content in one file).
3. **Phase 1:** a Markdown copy of every page at `<url>.md`, announced with `<link rel="alternate" type="text/markdown">` (llms.txt v2).
4. **Later:** read-only MCP server with `list_modules`, `search_topics`, `get_topic`, `get_papers`, built from the same `curriculum.json` and MDX files.

## 3c. Hierarchy
**Track → Part → Chapter → Lesson → steps.** The 24 former "modules" are now *chapters*, grouped into 7 *parts* (Use LLMs, Build with LLMs, How LLMs work, Knowledge and retrieval, Ship it, Safe and responsible AI, Go deeper). Sub-topics are the steps inside a lesson, not another navigation level. New subjects (Machine Learning, Data Engineering) are new tracks with the same shape.

## 3d. Future features (noted, not started)
- **System design lessons** with Azure, AWS and GCP variants (`.claude/skills/system-design-lesson/SKILL.md`).
- **Book explainers**: for books such as MLOps and machine learning titles, a page per book with what each chapter covers and the main points to capture, linked to our lessons. Own-words summaries only.
- Voice narration for lessons.
- MCP server and `llms.txt` for agents.

## 4. Visual style

Goal: diagrams that explain the mechanism, in the style of designed-to-scale.vercel.app (could not be opened from the build environment; screenshots needed to match it closely).

- Every "How" section has a step-through diagram: Next/Previous buttons highlight one stage at a time with a short caption.
- Signature interactive demos: tokenizer, embedding space (2-D projection), similarity calculator (cosine vs BM25), sampling playground (temperature, top_p, top_k on a real distribution), HNSW search walk, hybrid search + RRF merge, chunking playground, agent loop, MCP handshake sequence, RAG pipeline.
- One colour language: input, process, store, model, output each have a fixed colour across all diagrams.

## 5. Tech stack

Next.js + MDX (Fumadocs); lesson scenes in SVG animated with GSAP 3.12.5; Lucide icons; IBM Plex Mono + IBM Plex Sans (see docs/design-system.md, docs/motion.md, docs/icons.md); Pagefind/Fumadocs search, Vercel hosting. CI: frontmatter schema check, link checker (also validates arXiv IDs), markdownlint. License: MIT for code, CC BY 4.0 for content.

## 6. Roadmap

| Phase | Scope |
|---|---|
| 0 ✅ | Plan, curriculum data, template |
| 0b | AGENTS.md schema, index.md / log.md conventions, lint script |
| 1 | Site skeleton, home map with level filter, 185 stub pages (What + level), papers page |
| 2 | Beginner topics across all modules (59 pages): a complete beginner path first |
| 3 | Intermediate topics (95), scenarios, question bank |
| 4 | Advanced topics (31) and Frontier |
| 5 | Interactive demos |
| 6 | Layer 2: In practice (providers, frameworks, products) |
| 7 | Layer 3: Data Engineering, ML/MLOps, cloud guides |

Writing by level (not module by module) gives readers a full beginner path early.

## 7. Content rules

- Every factual claim links to a source (paper, official docs, reputable repo).
- Plain language first; math second.
- Explain the How, not only the What.
- Layer-1 pages are vendor-neutral; product names only as examples.
- Fast-moving pages carry `last_reviewed` and are re-checked quarterly.
- No personal or company details from source material; interview content is generalised.
