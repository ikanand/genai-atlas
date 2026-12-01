# Icons

**Library:** [Lucide](https://lucide.dev) (ISC licence), pinned `lucide@0.460.0`, loaded from
`https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. No other icon sets.

**Use:** `lucide.createElement(lucide.icons.PascalName)` inside SVG scenes; `data-i="kebab-name"` placeholders in HTML
are replaced at load (see `iconEl()` in `docs/lesson-embedding.html`). Stroke icons only, `currentColor`.

**Sizes:** UI 14–18px; scene badges 22px inside a 42px white circle with a 2px edge; pills: font size + 1px.

## Concept → icon map (keep consistent across lessons)
| Concept | Icon |
|---|---|
| Text, document, sentence | `file-text` |
| Tokenizer, splitting | `scissors` |
| Vocabulary, list, dictionary | `book-open` |
| Embedding table, matrix | `table-2` |
| Vectors, rows | `rows-3` |
| Meaning map, vector space | `map` |
| Model, LLM | `brain` |
| Search, retrieval | `search` |
| Vector database, storage | `database` |
| Agent | `bot` |
| Tool, function call | `wrench` |
| MCP server, plug-in | `plug` |
| Gateway, proxy | `shield-check` |
| Memory | `history` |
| Prompt, message | `message-square` |
| Evaluation, metrics | `gauge` |
| Observability, tracing | `activity` |
| Security, guardrail | `shield` |
| Governance, policy | `scale` |
| Cost | `coins` |
| Speed, latency | `timer` |
| Settings, parameters | `sliders-horizontal` |
| ID, number | `hash` |
| Key idea | `lightbulb` |
| Question | `circle-help` |
| Done / to do | `circle-check` / `circle` |

UI controls: `rotate-ccw` (replay), `play` / `pause`, `maximize-2` / `minimize-2` (expand), `arrow-left` / `arrow-right`, `sun` / `moon`.

Add new rows here when a lesson introduces a new concept, so the next lesson reuses the same icon.
