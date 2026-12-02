# Fact-check: welcome, reference and practice lessons

Scope: the two new Welcome lessons (checked as written) and three moved lessons. Network note: arxiv.org was blocked from the shell, so arXiv and Anthropic pages were checked with WebFetch. aima.cs.berkeley.edu could not be reached (host not allowed).

## welcome--what-is-generative-ai (new)
| Claim | Verdict | Source or reason |
|---|---|---|
| AI is a computer doing a job that normally needs human thinking; rule-based programs count | ok | Standard definition; Russell and Norvig cover rule-based and learning methods |
| Classic chess programs and route finders are AI without machine learning | ok | Classic engines use hand-written evaluation and search; route finding uses search algorithms. Wording says "classic" on purpose |
| Spam filters, photo tagging, face unlock, recommendations are machine learning | ok | Common, well-documented uses |
| Generative AI creates new content (text, image, audio, code); sits inside machine learning | ok | Standard usage; GAN paper (arXiv 1406.2661, 2014) and Transformer paper (1706.03762, 2017) checked |
| Most generative AI uses deep learning | ok | Stated cautiously ("most") in the honesty note; deep learning is not drawn as a circle |
| "Thousands of labelled photos" | ok | Marked as an example size in the honesty note |
| Everyday uses list (chat, translation, summaries, images, code, writing) | ok | Labelled a sample, not complete |
| AIMA citation (aima.cs.berkeley.edu) | unverified | Site could not be reached; the book and URL are well known, description kept general |
Teaching: only forward mentions are LLM (named, taught next chapter), Hallucination (named as the lesson) and Transformer (named). No unexplained jargon.

## welcome--how-this-course-works (new)
| Claim | Verdict | Source or reason |
|---|---|---|
| 263 lessons, 26 chapters, 9 parts | ok | Counted from data/curriculum.json; labelled "planned" and "some still being written" |
| Level counts 86 / 142 / 35 | ok | Counted from curriculum.json |
| 34 Beginner lessons in Part 1; per-chapter counts 2, 7, 3, 9, 6, 5, 2 | ok | Counted from curriculum.json (sum 34); may change as the course grows (said in the note) |
| Page anatomy (scene, step panel, course list, step dots, reference cards) and keys Left, Right, Space, R, swipe | ok | Checked against scripts/build_lessons.py and docs/lib/engine.js |
| "Most lessons 6 to 8 steps, about 5 to 8 minutes" | ok | Matches AGENTS and lesson json (5 to 7 minutes in existing lessons) |
| Part descriptions (agents, MCP, embeddings named as taught in Parts 2 and 3) | ok | Names where each is taught; matches part and chapter list |
| Paths (Beginner, Builder, Architect) | ok | Suggestions, labelled as such. Glossary described as look-up, Part 8 as end-of-course practice |
| Source card links to ../plan.html | ok | docs/plan.html exists |

## reference--glossary (moved to a late reference page)
| Claim | Verdict | Source or reason |
|---|---|---|
| Entry definitions (token, context window, temperature, system prompt, embedding, semantic search, RAG, reranking, agent, tool calling, MCP, human in the loop, hallucination, guardrails, evaluation, red teaming) | ok | Standard meanings, consistent with the taught lessons |
| Abbreviation expansions (LLM, RAG, MCP, RLHF, PII, API) | ok | Standard |
| Colleague sentence explained in plain words | ok | Flagged as a simplification in the lesson |
| Wording treating it as course start | fixed | Step 1 said "four words you may not know yet"; now "you may have forgotten" (also in narration), since every term was taught earlier |
| Empty Papers card | fixed | Added Lewis et al. 2020, arXiv 2005.11401 (title and year checked) |

## architect-practice--the-architect-answer-pattern (end-of-course practice)
| Claim | Verdict | Source or reason |
|---|---|---|
| Five parts: What, How, With what, Why, Risks and operations | ok | Project's own pattern, not an external standard |
| Search-first vs retraining: re-index on change, can show source, retraining slower and harder to trace | ok | Presented as general tendencies in the lesson |
| "Building effective AI agents" card: explains how parts work and when not to use agents | ok | Checked: article says to find the simplest solution and may mean not building agentic systems |
| Step 2 question "Where do I start?" and "Start with What" | fixed | Read like a course start; now "What comes first in the answer?" and "Open with What" |
| Uses terms from earlier chapters (RAG, passages, search index, fine-tuning) with lesson names | ok | Fine for an end-of-course page |

## context-memory--ai-jargon-map
| Claim | Verdict | Source or reason |
|---|---|---|
| Workflow = predefined code paths; agent = model directs its own process | ok | Anthropic "Building effective AI agents": workflows are orchestrated "through predefined code paths", agents "dynamically direct their own processes and tool usage" |
| Context engineering = choosing what goes into the model's input | ok | Anthropic "Effective context engineering for AI agents": "curating and maintaining the optimal set of tokens" |
| Prompt inside context inside harness (nesting) | ok | Labelled in the lesson as a common reading, not a standard |
| Search vs RAG vs memory; model vs system vs product | ok | Standard usage; honesty notes present |
| "Reading any later lesson on this site" | fixed | Now "the lessons that follow", which fits its place in Part 4 |

## Summary
Lessons built: 2. Lessons audited: 3. Fixes: 5 text changes plus 1 added source. All five pages rebuilt, no console errors at 1280px or 390px. docs/index.html regenerated with build_index.py.
Unverified: AIMA book link only.
