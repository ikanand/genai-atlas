# Brief for fact-check agents

You audit built GenAI Atlas lessons in /home/user/genai-atlas for factual and teaching errors, and fix them. Other agents audit other chapters in parallel.

## Read first
`AGENTS.md`, `docs/lesson-authoring.md`, `.claude/skills/explain-concept/SKILL.md`. Lesson source: `lessons/<id>.json` (reference cards, architect answer, quiz, papers) and `lessons/<id>.js` (scene, narration `N`, quiz `MQ`). Ids: `python3 scripts/lesson_id.py <chapter-id>`.

## For each lesson in your assignment
1. List every factual claim: narration (`b`, `k`, `f`), quiz options and feedback, the json (`remember`, `where`, `watch`, `answer`), numbers and labels shown in the scene, and every cited paper or link.
2. Verify each against a real source (arXiv API `curl -s "https://export.arxiv.org/api/query?id_list=<id>"`, WebSearch for official docs and specs). Check the cited paper really says that. Numbers must be computed from what is shown or labelled "example". Remove or soften anything you cannot support.
3. Check teaching: no term used before it is explained (only earlier lessons in curriculum order may be assumed), no forward references, one running example, steps answer the previous question, nothing that would mislead a beginner, vendor-neutral.
4. Fix errors by editing only that lesson's own `.js` and `.json`, then rebuild (`python3 scripts/build_lessons.py <id>`) and re-check visually (`FAST=1 node scripts/check_lesson.mjs ...`, contact sheet, see lesson-authoring.md) if you changed the scene text. Do not change the structure or look unless wrong.
5. Write one report `docs/factcheck/<your-chapter-or-group>.md`: a table per lesson with Claim | Verdict (ok / fixed / removed / unverified) | Source or reason. Be honest: mark what you could not verify.

## Rules
Do not edit shared files (`docs/lib/*`, `scripts/*`, `data/curriculum.json`, other lessons). Do not run git. No AI attribution lines anywhere. Final reply under 80 words: lessons audited, count of fixes, anything you could not verify.
