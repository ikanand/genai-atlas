---
name: add-topic
description: Add, rename, move or remove a topic or module in the GenAI Atlas curriculum. Use whenever data/curriculum.json, CURRICULUM.md or the topic list changes.
---

# Add or change a topic

1. Open `data/curriculum.json`. Find the chapter (`chapters[]`) by `id` (`NN-slug`). Chapters are grouped into `parts[]`.
2. A topic is an array: `[name, what, level, flag, subtopics]`
   - `name`: short, unique across the whole file.
   - `what`: one plain sentence, max ~25 words, no unexplained jargon.
   - `level`: `"b"` Beginner, `"i"` Intermediate, `"a"` Advanced.
   - `flag`: `null`, or `"verify"` when reliable sources are thin.
   - `subtopics`: 3 to 6 short phrases, in teaching order.
3. Place the topic in **teaching order**: a topic may only depend on topics before it, in its module and in earlier modules. Course order: basics → calling an LLM → inputs → prompting → model choice → agents → MCP → under the hood → vector search → RAG → context and memory → evaluation → production → safety and governance → fine-tuning → inference → knowledge engineering → frontier.
4. New chapter: add `{ "id": "NN-slug", "name": ..., "tag": ..., "topics": [...] }` and list its id in one part's `chapters`. If you insert in the middle, renumber ids and update `parts`, `papers`, `scenarios`, `radar` (they store chapter ids).
5. Papers: add `[title, year, arxivId, moduleId, level]` to `papers` if a key paper explains the topic.
6. Run `python3 scripts/gen_curriculum.py` and check the counts it prints.
7. Check uniqueness: no duplicate topic names.
8. Update `docs/STATUS.md` (topic added, lesson not started).
9. Commit `data/curriculum.json` and `CURRICULUM.md` together.

## Placement guide
- A concept that is product-specific belongs in layer 2 (`later` in the JSON), not in a module.
- Named tools or fast-moving ideas go to `radar`, linked to the module that explains the idea.
- If unsure about level: Beginner = needed to use AI apps; Intermediate = needed to build them; Advanced = needed to train, optimise or research.
