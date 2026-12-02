# AGENTS.md: how to work on GenAI Atlas

This file is for any coding agent (Claude Code, Codex, GitHub Copilot, Cursor) and for humans.
Read it fully before changing anything.

## 1. What this project is
GenAI Atlas is an open-source learning site for Generative AI engineering, built as a professional,
enterprise-grade learning platform. Each concept gets an **animated, step-by-step lesson** (style
reference: designedtoscale.app) plus reference sections (trade-offs, risks, architect answer, quiz, papers).

- Audience: new learners first; every topic is tagged Beginner / Intermediate / Advanced.
- Concepts are vendor-neutral (layer 1). Provider and product pages come later (layer 2). Data
  Engineering and ML tracks come after that (layer 3).

## 2. Repository map
| Path | What it is |
|---|---|
| `data/curriculum.json` | **Single source of truth** for modules, topics, sub-topics, levels, papers, scenarios, radar. |
| `CURRICULUM.md` | Generated from the JSON. Never edit by hand. |
| `PLAN.md` | Product plan: layers, page template, site structure, roadmap. |
| `docs/coverage.md` | Checks every item of the owner's external topic lists against a lesson. |
| `docs/STATUS.md` | What is done, in progress and next. Update it when you finish work. |
| `docs/lesson-authoring.md` | How to write and build a lesson, step by step. |
| `docs/design-system.md` | Colours, type, layout, components. Tokens live in `design/`. |
| `docs/icons.md` | Icon library, version and the concept-to-icon map. |
| `docs/motion.md` | Animation library, motion vocabulary and when to use which motion. |
| `docs/content-model.md` | Schema of `curriculum.json` and topic files. |
| `design/tokens.json`, `design/tokens.css` | Design tokens (light and dark). |
| `docs/lesson-embedding.html` | Reference lesson: concept story (problem → idea → solved). |
| `docs/lesson-transformer.html` | Reference lesson: build a system part by part, output after each part. |
| `docs/plan.html` | Interactive plan / outline page (reads `curriculum.json`). |
| `docs/reference-analysis.md` | What we learned from designed-to-scale (lesson anatomy, story shape, scene vocabulary). |
| `docs/design-options.html` | Superseded design exploration. Do not copy. |
| `REFERENCES.md` | Curated external repos and sources. |
| `.claude/skills/` | Reusable agent skills (plain Markdown; any agent can read them). |
| `scripts/gen_curriculum.py` | Regenerates `CURRICULUM.md`. |
| `scripts/check_lesson.mjs` | Screenshots every step of a lesson on desktop and phone. |

## 3. Skills (read the one that matches your task)
| Task | Skill file |
|---|---|
| Explain any concept simply, write narration | `.claude/skills/explain-concept/SKILL.md` |
| Add or change a topic in the curriculum | `.claude/skills/add-topic/SKILL.md` |
| Build an animated lesson page | `.claude/skills/build-lesson/SKILL.md` |
| Architecture / system-design lesson (with cloud variants) | `.claude/skills/system-design-lesson/SKILL.md` |

## 4. Commands
```bash
python3 scripts/gen_curriculum.py          # after any change to data/curriculum.json
python3 scripts/lesson_id.py [chapter-id]  # lesson ids and which are built
python3 scripts/build_lessons.py <id>      # lessons/<id>.json+js -> docs/lessons/<id>.html (see docs/lesson-authoring.md)
python3 scripts/build_index.py             # regenerates docs/index.html (course home with links to every built lesson)
FAST=1 node scripts/check_lesson.mjs docs/lessons/<id>.html 1   # screenshots to ./.shots/
python3 -m http.server -d docs 8000        # view prototypes at http://localhost:8000
```

## 5. Rules
1. **Curriculum changes go in `data/curriculum.json` only**, then run the generator. Hierarchy: Track → Part → Chapter → Lesson → steps (see `docs/content-model.md`). Keep chapter ids `NN-slug`.
2. **Teaching order matters**: chapters and lessons are listed in the order a learner meets them; never depend on a later topic.
3. **Every topic has a level** (`b`, `i`, `a`) and 3 to 6 sub-topics.
4. **Lessons follow the explain-concept skill**: one running example, each step answers the question the last step raised, no unexplained words, honest numbers.
5. **Design**: use tokens from `design/` (warm paper theme, not bright white); IBM Plex Mono for headings and labels, IBM Plex Sans for explanations; Lucide icons only; GSAP for lesson animation. No other UI or animation libraries. Never crop content with camera zooms on desktop.
6. **Pin versions** of CDN libraries (see `docs/icons.md`, `docs/motion.md`).
7. **Vendor-neutral concept pages.** Product names only as examples; provider specifics go to layer 2.
8. **Cite sources** for every factual claim (papers, official docs). Flag uncertain topics with `"verify"`.
9. **Accessibility**: works at 390px wide, light and dark mode, keyboard (← → Space R), `prefers-reduced-motion`.
10. **No personal or company details** from source material in content.
11. Update `docs/STATUS.md` when you finish a piece of work.
12. **No AI attribution** in commits, files or PRs (no `Co-Authored-By`, session links or "generated by" lines).
13. **Review**: the project owner reviews chapters as they are published and may ask for changes; fix them before building on top.

## 6. Definition of done for a lesson
- [ ] Narration passes the explain-concept checklist.
- [ ] `node scripts/check_lesson.mjs <file>` shows no overlaps or cut-off labels at 1280px and 390px.
- [ ] No console errors; light and dark mode readable.
- [ ] Reference sections filled: Remember, Where you meet it, Watch out, Architect answer, Quick check, Papers, Related, Referenced by.
- [ ] Topic marked done in `docs/STATUS.md`.
