# Fact-check: chapter 13-evaluation (16 built lessons)

Lessons: why-evaluate, golden-datasets, error-analysis, human-labeling, synthetic-test-data, benchmarks, llm-as-judge, pairwise-comparison-and-rubric-scoring, retrieval-metrics, answer-metrics, rag-evaluation-faithfulness-relevance-context-precision, hallucination-detection, trajectory-evaluation, tool-call-accuracy, regression-tests-and-eval-gates, online-a-b-evaluation (all ids prefixed `evaluation--`).

## Sources and what was reachable
- **arXiv API**: all 25 cited arXiv ids fetched; every title and year matches the json. Abstracts read this session for MT-Bench, Fair Evaluators, EvalGen (Who Validates the Validators), Agent-as-a-Judge, tau-bench, Gorilla, Cheater, Prompt-format sensitivity. Other papers (MMLU, GPQA, SWE-bench, TruthfulQA, Chatbot Arena, HELM, CheckList, Dynabench, Self-Instruct, SelfCheckGPT, FActScore, Ragas, ARES, BEIR, AgentBench, InstructGPT, LLM-as-a-Judge survey) were checked by title/year only; their one-line blurbs match the abstracts as I know them.
- **DOIs**: Kohavi 2009, Jarvelin and Kekalainen 2002 confirmed by WebSearch (venue, year, DOI). Cohen 1960 DOI confirmed only through secondary reference lists (publisher page not retrieved). crossref.org was not reachable.
- **Arithmetic**: every example number was recomputed (kappa, nDCG, MRR, recall/precision, win rate, confidence ranges, costs, grids).
- All names, scores and counts in the scenes are labelled examples in each lesson.

## Summary of changes (6 fixes, 5 lessons rebuilt)
1. why-evaluate: the 20-question grid showed 15 passes while text, counter and score said 14 (70%). Grid now has 6 failures.
2. trajectory-evaluation: Run B "9 steps" but "lookup_order called 4 times" (would be 7 steps); now 6 times. Column header "right order" (mixed up with step order) is now "right id", matching the swapped order id 1024 vs 1042.
3. pairwise-comparison: quiz feedback "removes most of the position bias" overclaimed; now "A win then cannot come from position alone". "Easier and steadier" softened to "often easier for a judge" (scene note and json); not directly supported by the cited papers.
4. hallucination-detection: architect answer "together they catch most unsupported answers" unsupported; now "catch more than any one alone".
5. tool-call-accuracy: self-referential footnote reworded.
6. Visual re-check: not done. `.shots/` is shared with other agents running in parallel (the images I found belonged to another lesson), so a clean contact sheet was not possible. Changes are small text edits (one grid cell colour, a header label shortened to fit, a number); rebuilt without errors.

## evaluation--why-evaluate
| Claim | Verdict | Source or reason |
|---|---|---|
| Same prompt can give different answers; sampling picks words by chance | ok | Standard; temperature lesson is earlier |
| 3 of 5 runs pass | ok | Scene R5 matches |
| 14 of 20 = 70% | fixed | Grid showed 15 passes; corrected |
| A 70% vs B 80% on 20 = 2 questions; 140/200 vs 158/200 = 70% vs 79%, gap 18 | ok | Recomputed |
| Larger set harder to explain by luck | ok | Basic sampling statistics |
| HELM, CheckList, prompt-sensitivity papers | ok | Titles/years match; prompt-format abstract: up to 76 accuracy points |
| Forward mentions (Golden datasets, gates) | ok | Phrased as "covered in" |

## evaluation--golden-datasets
| Claim | Verdict | Source or reason |
|---|---|---|
| Sources: tickets, chat logs, search box; remove private data | ok | Practice advice |
| Developer-written sets are neater than real ones | ok | Plausible practice claim, no citation needed; shown with labelled examples |
| Expected answer = facts, not exact wording | ok | Standard |
| Coverage counts 40/32/18/0; 90 to 96 cases | ok | Labelled examples |
| CheckList (capability-organised tests), Dynabench (refreshed sets) | ok | arXiv 2005.04118, 2104.14337 |

## evaluation--error-analysis
| Claim | Verdict | Source or reason |
|---|---|---|
| 42 of 200 fail = 79% pass; 20 sampled; 9+5+4+2 = 20 | ok | Recomputed; scene selects 20 squares |
| Open coding (notes first, then group) | ok | Standard qualitative method, used as named |
| 79% to 86% after fix | ok | Labelled example |
| Who Validates the Validators: criteria shift after seeing outputs | ok | EvalGen abstract (criteria drift) |
| CheckList: failure types become tests | ok | 2005.04118 |

## evaluation--human-labeling
| Claim | Verdict | Source or reason |
|---|---|---|
| 8 of 10 agree; chance 0.58; kappa 0.52 | ok | Recomputed from the rows: pA=pB=0.7, (0.8-0.58)/0.42 = 0.524 |
| Cohen's kappa = agreement beyond chance, 1 perfect, 0 chance | ok | Standard definition |
| Percent agreement misleading when one label is common | ok | Standard |
| 200 x 2 x 1 min = 400 min = 6.7 h | ok | Arithmetic; minute per label labelled an assumption |
| Random sample for the rate, flagged cases kept out of the rate | ok | Sampling logic |
| Cohen 1960 DOI | ok | Secondary reference lists only |
| InstructGPT describes labeler instructions and agreement checks | ok | arXiv 2203.02155 title/year checked; content from memory (inter-labeler agreement reported) |

## evaluation--synthetic-test-data
| Claim | Verdict | Source or reason |
|---|---|---|
| 15 real + 185 synthetic = 200; coverage table sums to 200 | ok | Recomputed (8+5+2+0 = 15; 52+45+48+40 = 185) |
| Model-written questions more polite and uniform | ok | Plausible and softly worded; no source |
| A model may find its own style easier | ok | Consistent with self-preference finding in MT-Bench |
| Self-Instruct: generate then filter | ok | 2212.10560 |
| CheckList: template-generated tests | ok | 2005.04118 |

## evaluation--benchmarks
| Claim | Verdict | Source or reason |
|---|---|---|
| MMLU: multiple choice, 57 subjects | ok | arXiv 2009.03300 |
| GPQA: hard science questions written by experts | ok | 2311.12022 |
| SWE-bench: fix real GitHub issues | ok | 2310.06770 |
| TruthfulQA: questions where misconceptions give false answers | ok | 2109.07958 |
| Chatbot Arena: votes between two anonymous answers, ratings computed | ok | 2403.04132 |
| Contamination inflates scores | ok | 2311.01964 abstract (benchmark leakage) |
| Model X/Y/Z scores | ok | Labelled made-up |

## evaluation--llm-as-judge
| Claim | Verdict | Source or reason |
|---|---|---|
| Position, verbosity, self-enhancement biases | ok | MT-Bench abstract |
| Strong judges agree with people about as often as people agree (over 80%) | ok | MT-Bench abstract |
| Order changes verdicts | ok | 2305.17926 abstract |
| Survey of LLM-as-a-judge | ok | 2411.15594 title/year |
| 45 of 50 = 90%; scene cells 30+3+2+15 = 50 | ok | Recomputed |
| Rubric, JSON output, fixed judge prompt | ok | Practice advice |

## evaluation--pairwise-comparison-and-rubric-scoring
| Claim | Verdict | Source or reason |
|---|---|---|
| Scores 8,7,9 vs 7,9,8 flip ranking | ok | Labelled made-up illustration |
| Pairwise "easier and steadier" than 1-10 scoring | fixed | Softened to "often easier"; not demonstrated by cited papers |
| Both orders, count a win only if they agree | ok | Matches the swapping idea in 2305.17926 (balanced position calibration) |
| "That removes most of the position bias" (quiz feedback) | fixed | Overclaim; reworded |
| 32 + 14 + 4 = 50; 64% | ok | Recomputed |
| Rubric 2+2+1 = 5 of 6; 24 of 30 = 80% | ok | Recomputed |
| Chatbot Arena rankings from pairwise votes | ok | 2403.04132 |

## evaluation--retrieval-metrics
| Claim | Verdict | Source or reason |
|---|---|---|
| Relevant at ranks 2, 3, 5; recall@3 0.67, recall@5 1.00; precision@3 0.67, @5 0.60 | ok | Recomputed |
| MRR (1/2 + 1 + 1/4)/3 = 0.58 | ok | Recomputed |
| nDCG 0.69; reranked 1.00 with same recall/precision | ok | Recomputed: DCG 3.28 / ideal 4.76 |
| DCG formula grade / log2(rank+1) | ok | Jarvelin and Kekalainen 2002 (common form); DOI confirmed |
| BEIR uses nDCG@10 | ok | 2104.08663 |

## evaluation--answer-metrics
| Claim | Verdict | Source or reason |
|---|---|---|
| Groundedness 1/2, completeness 1/3, relevance 3/5 | ok | Arithmetic consistent with scene |
| RAGAS packages such checks | ok | 2309.15217 (faithfulness, answer relevance); open-source library exists |
| Definitions differ between libraries | ok | Stated as caveat |
| Quiz: accurate but missing points means completeness | ok | Logic |

## evaluation--rag-evaluation-faithfulness-relevance-context-precision
| Claim | Verdict | Source or reason |
|---|---|---|
| Faithfulness 2 of 3 | ok | Matches scene |
| Answer relevance by generated questions vs original | ok | Ragas paper approach, flagged as simplified |
| Context precision 2/3, recall 2/2 as plain counts | ok | Footnote says library versions rank-weight |
| ARES trains judges for context relevance, faithfulness, answer relevance | ok | 2311.09476 |
| Score-pattern diagnosis grid | ok | Reasoning, labelled |

## evaluation--hallucination-detection
| Claim | Verdict | Source or reason |
|---|---|---|
| Hallucination definition | ok | Standard |
| Agreement 2 of 5 = 0.40; token probabilities sum to 1.00 | ok | Recomputed |
| SelfCheckGPT: sample agreement | ok | 2303.08896 |
| FActScore: atomic facts vs source | ok | 2305.14251 |
| Logprobs not available in every API | ok | True of some providers |
| "Together they catch most unsupported answers" | fixed | No evidence; softened |

## evaluation--trajectory-evaluation
| Claim | Verdict | Source or reason |
|---|---|---|
| tau-bench compares final database state with goal state; policies | ok | 2406.12045 abstract |
| AgentBench: several interactive environments | ok | 2308.03688 |
| Agent-as-a-Judge: feedback on intermediate steps | ok | 2410.10934 abstract |
| Run A 3 of 4 steps match | ok | Scene |
| Run B 9 steps vs 4 and "repeated one lookup" | fixed | Scene said 4 lookups (=7 steps); now 6 |
| Column "right order" in tool-call check | fixed | Renamed "right id" (the error is the order id) |
| Forward ref to Testing and debugging agents | ok | Earlier lesson (07-agents) |

## evaluation--tool-call-accuracy
| Claim | Verdict | Source or reason |
|---|---|---|
| Gorilla evaluates API calls for correct names and arguments | ok | 2305.15334 abstract (argument accuracy) |
| tau-bench final database state, policy compliance | ok | 2406.12045 |
| Scene counts: 2 of 2 tools, 1 of 2 args, 1 extra call | ok | Match the three listed calls |
| Footnote "How tool calling works is covered in How tool calling works" | fixed | Reworded |

## evaluation--regression-tests-and-eval-gates
| Claim | Verdict | Source or reason |
|---|---|---|
| 45/50 = 90%, 42/50 = 84%; 1 fixed, 4 broken | ok | Scene arrays: 5 failing before, 8 after |
| Gate 88%, 92% passes | ok | Labelled examples |
| CI = continuous integration; required checks block merge | ok | Standard; code-host feature |
| MT-Bench relevance to judged gates | ok | 2306.05685 |

## evaluation--online-a-b-evaluation
| Claim | Verdict | Source or reason |
|---|---|---|
| 95% range for +3 pts at n=200: about -7 to +13; at n=5000: about +1 to +5 | ok | Recomputed with normal approximation (-6.5 to +12.5; +1.1 to +4.9) |
| $0.012 to $0.016 = +33% | ok | Arithmetic |
| Random, consistent assignment (hash id); guardrails; rollback | ok | Standard practice, Kohavi et al. 2009 (DOI confirmed via search) |
| Stopping at first good-looking moment inflates false wins | ok | Standard (peeking) |
| "Few people click thumbs" | unverified | Common experience, no source; soft wording |

## Not verified
- Cohen 1960 publisher page and InstructGPT labeler-agreement numbers (checked only by secondary sources / memory).
- Full abstracts for ten papers listed above were not re-read; only titles and years confirmed.
- Visual re-check after fixes (shared `.shots/` race with other agents).
