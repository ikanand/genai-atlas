# Brief for lesson-building agents

You build animated lessons for GenAI Atlas in /home/user/genai-atlas. Many agents work in parallel on different chapters.

## Read first (in this order)
1. `AGENTS.md`, `docs/lesson-authoring.md` (the pipeline and helper API)
2. `.claude/skills/explain-concept/SKILL.md` (how to explain), `docs/design-system.md`, `docs/icons.md`
3. The reference lessons `lessons/llm-basics--what-an-llm-is.{json,js}`, `llm-basics--how-an-llm-generates-text.*`, `llm-basics--token.*` and look at a few of their screenshots

## Your job
Lesson ids come from `python3 scripts/lesson_id.py <chapter-id>` (it also shows which lessons already exist: skip those marked done). For every topic in your assignment, create `lessons/<id>.json` and `lessons/<id>.js`, build it, check it, fix it. In `data/curriculum.json` (read it) each topic is `[name, what, level, flag, subtopics]`: use `what` as the one-line definition, `level` for difficulty, and the sub-topics as the outline of the steps (you may merge or split to get 6-8 steps; first step is a concrete problem, last step solves the same running example).

## Rules
- Create only your own `lessons/<id>.*` files. **Do not edit** any shared file (`docs/lib/*`, `scripts/*`, `data/curriculum.json`, other lessons, docs) and **do not run any git command**. Build only your own ids: `python3 scripts/build_lessons.py <id> [<id>...]`.
- Check every lesson (see docs/lesson-authoring.md "Check"): FAST screenshots, view the contact sheet, fix overlaps, cut-off text, empty or cluttered steps and leftovers from the previous step. Also glance at the phone sheet. No console errors.
- Teaching: new-learner level, one running example per lesson, define every new word, no forward references (only use lessons earlier in curriculum order; say "covered in <lesson>" for later ideas), no "?" puzzles in the scene, honest numbers (label examples), short narration. Vary the visuals between lessons (bars, tables, flows, sequence diagrams, state machines, grids), do not reuse one layout for everything. Advanced topics may use more steps but keep each step simple.
- Facts: vendor-neutral; every factual claim must be true. Use only papers/docs you verified (arXiv ids via `curl -s "https://export.arxiv.org/api/query?id_list=<id>"`; use the WebSearch tool for other sources). If a topic is flagged `verify` in curriculum.json, or you are unsure of a fact, search first, and if still unsure state it cautiously and say so in the lesson's honesty note. Never invent numbers, versions or product features.
- No personal or company details. No AI attribution lines anywhere.
- `related` and `by` entries must be topic names that exist in curriculum.json.
- Final reply (under 80 words): the ids you finished, and any known problem.
