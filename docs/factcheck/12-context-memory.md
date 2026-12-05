# Fact-check: chapter 12-context-memory (12 built lessons)

Lessons: prompt-vs-context-vs-harness-engineering, context-management, memory-types, building-long-term-memory, conversations-longer-than-the-window, compaction, agent-skills, skill-vs-agent, subagents, just-in-time-retrieval, structured-note-taking, ai-jargon-map.

## Sources and what was reachable
- arXiv API: titles of 2309.02427 (CoALA), 2304.03442 (Generative Agents), 2310.08560 (MemGPT), 2504.19413 (Mem0), 2307.03172 (Lost in the Middle) match the lessons. Paper claims were compared with the abstracts as I know them; abstracts were not re-read in this session.
- anthropic.com fetched OK: effective-context-engineering (quotes confirmed: "natural progression of prompt engineering", compaction keeps decisions/bugs/details and discards redundant tool output, CLAUDE.md up front plus glob/grep just in time, note-taking, sub-agent summaries "often 1,000-2,000 tokens", context rot, "smallest set of high-signal tokens"); multi-agent-research-system (agents about 4x, multi-agent about 15x tokens of chat; subagents with own windows, in parallel); effective-harnesses-for-long-running-agents (26 Nov 2025; claude-progress.txt with git history; "compaction isn't sufficient"); building-effective-agents (workflows vs agents, orchestrator-workers, "simplest solution possible"); equipping-agents-for-the-real-world-with-agent-skills (16 Oct 2025; name+description preloaded, progressive disclosure, scripts run without loading code).
- agentskills.io is not resolvable here. Spec claims (SKILL.md with name and description, optional scripts/references/assets, name+description at startup) confirmed through the GitHub repo page agentskills/agentskills and WebSearch snippets of the spec; the exact spec page text is unverified.
- "About 100 tokens per skill": not in Anthropic's article; search snippets disagree on unit (tokens/words). Kept as a labelled example.

## Summary of changes (4 fixes, 4 lessons rebuilt)
1. just-in-time-retrieval: "500 file paths = about 1,000 tokens" was unrealistically low (about 2 tokens per path). Now about 3,000 tokens, total 4,000 (3,000 + 200 + 800); bar, labels, heading and narration updated. Built; check_lesson shows no errors (desktop, phone).
2. agent-skills: paper link claude.com/blog/... only redirects (308); changed to the canonical anthropic.com/engineering URL.
3. skill-vs-agent: paper title corrected to the real title "Equipping agents for the real world with Agent Skills".
4. memory-types: footnote now says episodic and semantic memory are themselves kinds of long-term memory (the lesson shows user facts as a separate box), to avoid misleading a beginner.

## prompt-vs-context-vs-harness-engineering
| Claim | Verdict | Source or reason |
|---|---|---|
| Context engineering = natural progression of prompt engineering; context is all tokens in a call | ok | Anthropic context-engineering article |
| Harness = code that builds context, runs model and tools, checks; terms informal | ok | Consistent with Anthropic harness article; lesson flags terms as informal |
| Token counts (~120, ~80, ~60, ~200, ~10), order 1042 | ok | Labelled examples |
| Three paper links | ok | All load; blurbs match |

## context-management
| Claim | Verdict | Source or reason |
|---|---|---|
| Lost in the Middle: start/end used better than middle | ok | arXiv 2307.03172; lesson notes it tested 2023 models |
| Longer context can lower accuracy ("context rot") | ok | Anthropic article uses the term |
| Prompt caching rewards stable-first ordering | ok | Standard provider behaviour |
| 120,000 vs 100,000 window; budget 3,000+2,000+60,000+20,000+15,000 = 100,000; solved 3,000+2,000+4,000+1,500+5,000 = 15,500 | ok | Recomputed; labelled examples |

## memory-types
| Claim | Verdict | Source or reason |
|---|---|---|
| CoALA: working, episodic, semantic, procedural memory | ok | arXiv 2309.02427 |
| Generative Agents memory stream with retrieval and reflection | ok | arXiv 2304.03442 |
| MemGPT: small context plus external storage | ok | arXiv 2310.08560 |
| Long-term shown as a fourth box beside episodic and semantic | fixed | Footnote added that they are kinds of long-term memory |
| Model keeps nothing between calls | ok | Stateless API behaviour |

## building-long-term-memory
| Claim | Verdict | Source or reason |
|---|---|---|
| Extract, store with embedding, retrieve, update, forget pipeline | ok | Mem0 paper (arXiv 2504.19413) describes extract/consolidate/retrieve |
| 60 chats x 3,000 = 180,000 | ok | Arithmetic |
| Privacy laws let people request erasure | ok | General (e.g. GDPR Art. 17); lesson tells reader to check local rules |
| Scores, dates, vector values | ok | Labelled examples |

## conversations-longer-than-the-window
| Claim | Verdict | Source or reason |
|---|---|---|
| Trim / summarise / retrieve trade-offs | ok | MemGPT, context-engineering article |
| Window 1,000+300+200+6,000 = 7,500; 20 turns x 300 | ok | Recomputed, labelled examples |
| Lost in the Middle blurb | ok | arXiv 2307.03172 |

## compaction
| Claim | Verdict | Source or reason |
|---|---|---|
| Compaction = summarise near limit, restart with summary; keep decisions, bugs, details; drop redundant tool output | ok | Anthropic context-engineering article |
| Compaction alone not enough across many windows | ok | Anthropic harness article |
| 95,000 to about 14,000; 80 percent threshold; port 8081 | ok | Labelled examples |
| MemGPT: recursive summarisation | ok | arXiv 2310.08560 (eviction with recursive summary) |

## agent-skills
| Claim | Verdict | Source or reason |
|---|---|---|
| Folder with SKILL.md (name, description) plus optional scripts, references, assets | ok | Anthropic article; agentskills GitHub repo |
| Name and description loaded at start; body on match; files and scripts on demand; script output only | ok | Anthropic article quotes |
| "About 100 tokens each" | unverified | Labelled example; sources disagree on unit |
| 5 x 1,200 = 6,000; 500 + 1,200 + 200 = 1,900 | ok | Recomputed |
| Paper link claude.com/blog | fixed | Redirects; canonical URL used |
| agentskills.io spec link | unverified | Host unreachable here; confirmed indirectly |

## skill-vs-agent
| Claim | Verdict | Source or reason |
|---|---|---|
| Skill runs with the host agent's rights; separate agent has own prompt, window, tools | ok | Anthropic skills article; footnote notes some products let skills limit tools |
| Separate agents cost more and own windows | ok | Multi-agent research article |
| "Start simple, add complexity only when needed" | ok | Building effective agents |
| 80,000 vs 600 tokens | ok | Labelled examples |
| Paper title | fixed | See above |

## subagents
| Claim | Verdict | Source or reason |
|---|---|---|
| Subagents have own context windows, run in parallel | ok | Multi-agent research article |
| Multi-agent about 15x tokens of chat | ok | Same article (agents alone about 4x) |
| Summaries "often 1,000-2,000 tokens" | ok | Context-engineering article |
| 10,000+3x40,000 = 130,000; 10,000+1,500 = 11,500 | ok | Recomputed |
| Orchestrator-workers pattern | ok | Building effective agents |

## just-in-time-retrieval
| Claim | Verdict | Source or reason |
|---|---|---|
| Light references plus search/read/list tools; hybrid with preloaded notes | ok | Context-engineering article (CLAUDE.md up front, glob/grep) |
| 500 x 800 = 400,000 tokens | ok | Arithmetic |
| Path list size | fixed | 1,000 to 3,000 tokens; totals now 4,000 |
| Refund policy, 30 days | ok | Labelled example |

## structured-note-taking
| Claim | Verdict | Source or reason |
|---|---|---|
| Agent writes notes outside the window and reads them later | ok | Context-engineering article |
| Progress file plus git history bridge sessions | ok | Anthropic harness article |
| 600 tokens, 12 files, npm test about 40 s | ok | Labelled examples |

## ai-jargon-map
| Claim | Verdict | Source or reason |
|---|---|---|
| Workflow = code fixes steps; agent = model chooses | ok | Building effective agents |
| Prompt in context in harness; informal terms | ok | Flagged as informal in lesson |
| RAG = search then answer; memory keeps earlier facts | ok | Consistent with earlier lessons |
| Paper URLs | ok | Both load (jargon-map uses /engineering/, others /research/ for the same article) |

## Teaching check
Terms used before explanation: none found. Pointers to later lessons (Harness engineering, Orchestrator-worker and handoffs, Workflow vs agent) are explicit "covered in" notes and those lessons exist. One running example per lesson.
