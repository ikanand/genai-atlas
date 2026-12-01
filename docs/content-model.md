# Content model

## Hierarchy
**Track → Part → Chapter → Lesson → steps.**
- **Track**: a subject (`genai` now; later `ml`, `data-eng`). One `curriculum.json` per track.
- **Part**: a few big groups (about 5–8) so the table of contents stays short.
- **Chapter**: about 3–15 lessons on one theme (JSON key `chapters`; the old name was `modules`).
- **Lesson**: one topic, one animated lesson (a topic array in `topics`).
- **Steps**: a lesson's sub-topics; they are steps inside the lesson page, not another level of navigation.

Example for a future ML track: Part *Supervised learning* → Chapter *Regression* → Lessons *Linear regression*, *Regularisation*.

## data/curriculum.json
```jsonc
{
  "version": 3,
  "track": "genai",
  "levels": {"b": "Beginner", "i": "Intermediate", "a": "Advanced"},
  "parts": [{"id": "01-use-llms", "name": "Use LLMs", "tag": "...", "chapters": ["00-start-here", "01-llm-basics"]}],
  "chapters": [
    {"id": "01-llm-basics", "name": "LLM basics", "tag": "What an LLM is and what it can and can't do",
     "topics": [
       ["Embedding",                    // name, unique
        "A list of numbers ...",        // what: one plain sentence
        "b",                            // level
        null,                           // flag: null | "verify"
        ["From text to numbers", "..."] // sub-topics in teaching order
       ]
     ]}
  ],
  "papers":    [["Attention Is All You Need", 2017, "1706.03762", "01-foundations", "b"]],
  "scenarios": [["How tool calling works", "08-agents"]],
  "radar":     [["2026-06", "Open Knowledge Format v0.1", "what it is", "https://...", "19-knowledge-engineering"]],
  "later":     {"In practice (layer 2)": ["..."], "New tracks (layer 3)": ["..."]}
}
```

## Lesson files (current prototype stage)
One self-contained HTML file per lesson under `docs/` (reference: `docs/lesson-embedding.html`).
When the site framework lands (Phase 1, see `docs/STATUS.md`), lessons move to
`content/genai/<module-id>/<topic-slug>.mdx` with this frontmatter, and the scene code moves to a shared component:

```yaml
type: concept            # OKF-style type field
title: Embedding
module: 01-foundations
level: b
summary: One plain sentence.
prerequisites: [token, vector]
related: [similarity-and-distance, semantic-search]
papers: [1301.3781, 1810.04805, 1908.10084]
last_reviewed: 2026-12-01
```

Each module folder also gets `index.md`; the repo keeps a `log.md` change log (LLM Wiki / OKF pattern).
