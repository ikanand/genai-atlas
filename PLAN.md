# GenAI Atlas — Project Plan

> One-stop, open-source education site for Generative AI engineering concepts.
> Structure based on the 13-layer "AI Engineering Master Tree for 2026" (DailyDoseofDS).
> Later tracks: Data Engineering, Classical ML.

---

## 1. Goals

1. **Explain every concept** in the tree (13 modules × 8 topics = 104 topic pages).
2. **Same template for every page** — easy to read, easy to contribute.
3. **Visual + interactive** — diagrams and small playgrounds, not walls of text.
4. **Curated, cited** — every page links to primary sources (papers, official docs) and best repos.
5. **Extensible** — "tracks" so Data Engineering and ML can be added without restructuring.

## 2. Site structure

```
/                       Home: the Master Tree as a clickable grid (13 rows × 8 cards)
/learn                  Learning paths (Beginner → Builder → Production → Frontier)
/genai/<module>         Module overview: why it matters, topic cards, prerequisites
/genai/<module>/<topic> Topic page (template below)
/glossary               A–Z one-line definitions (auto-generated from topic frontmatter)
/resources              Curated repos, courses, books, papers
/cheatsheets            One-page printable summary per module
```

Future tracks plug in at the same level: `/data-eng/...`, `/ml/...`.

## 3. Topic page template (every page)

| # | Section | Content |
|---|---------|---------|
| 1 | **TL;DR** | 1–2 sentence definition |
| 2 | **Why it matters** | The problem it solves; where you meet it in real systems |
| 3 | **Intuition** | Analogy + diagram (SVG/Mermaid) |
| 4 | **How it works** | Step-by-step mechanism, minimal math |
| 5 | **In code** | Short runnable snippet (Python), link to notebook |
| 6 | **Trade-offs** | Pros / cons / when NOT to use |
| 7 | **Common pitfalls** | Mistakes practitioners make |
| 8 | **Interview Qs** | 3–5 questions with collapsible answers |
| 9 | **Quick check** | 3 MCQs (self-test) |
| 10 | **Related topics** | Prev / next + cross-links |
| 11 | **Go deeper** | Papers, docs, repos (cited) |

Frontmatter drives navigation, glossary, search: `title, module, order, level, summary, prerequisites, related, tags, last_reviewed`.
See `content/_template.mdx`.

## 4. Tech stack (recommended)

| Need | Choice | Why |
|------|--------|-----|
| Framework | **Next.js + MDX** (via Fumadocs or Nextra) | Docs-style site, React components inside content |
| Diagrams | Mermaid + hand-made SVG | Versionable in git, theme-aware |
| Interactive demos | React components (tokenizer, attention heatmap, chunking & sampling playgrounds) | "Learn by touching" |
| Search | Built-in (Fumadocs/Pagefind) | No backend |
| Notebooks | `/notebooks/<module>/<topic>.ipynb` + "Open in Colab" | Runnable code |
| Hosting | Vercel (free) | Preview deploy per PR |
| Quality | markdownlint, link checker, frontmatter schema check in CI | Keeps 100+ pages consistent |

## 5. Repo layout

```
genai-atlas/
├── PLAN.md, CURRICULUM.md, REFERENCES.md, CONTRIBUTING.md
├── content/
│   ├── _template.mdx
│   └── genai/
│       ├── 01-foundations/{index.mdx, tokens.mdx, ...}
│       └── ... 13-frontier/
├── notebooks/            runnable examples per topic
├── components/           interactive widgets
├── public/diagrams/      SVGs
└── app/                  site code
```

## 6. Roadmap

| Phase | Scope | Output |
|-------|-------|--------|
| **0 — Plan** ✅ | Curriculum, template, references | This repo |
| **1 — Skeleton** | Site scaffold, home grid, 13 module pages, 104 stub pages with TL;DR | Navigable site |
| **2 — Core content** | Modules 1–6 full pages (Foundations → Context engineering) | 48 pages |
| **3 — Production content** | Modules 7–12 (Fine-tuning → Safety) | 48 pages |
| **4 — Frontier + extras** | Module 13, learning paths, cheatsheets, quizzes | Complete GenAI track |
| **5 — Interactivity** | Tokenizer, attention, sampling, chunking, RAG pipeline playgrounds | Widgets |
| **6 — New tracks** | Data Engineering, Classical ML | `/data-eng`, `/ml` |

Per-page workflow: draft → add diagram + code → verify every claim against a cited source → review → set `last_reviewed`.

## 7. Content rules

- Every factual claim → a source link (paper, official docs, or reputable repo).
- Plain language first, math second.
- Vendor-neutral; show 2+ tools where relevant.
- Fast-moving topics (Module 13, Module 6) carry a `last_reviewed` date and get re-checked quarterly.
- Link to reference repos; do not copy their content (respect licenses).

## 8. Open decisions

1. Site name / domain (working name: **GenAI Atlas**).
2. Fumadocs vs Nextra (both Next.js + MDX).
3. GitHub org/visibility and license (suggest: MIT for code, CC BY 4.0 for content).
