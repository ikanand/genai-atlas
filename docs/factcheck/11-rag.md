# Fact-check: chapter 11-rag (16 built lessons)

Lessons: rag-end-to-end, ingestion-and-connectors, parsing-ocr-and-layout, cleaning-and-deduplication, chunking-strategies, parent-child-chunking, contextual-retrieval, choosing-an-embedding-model, what-to-store-per-chunk, query-rewriting, hyde, grounded-answers-and-citations, keeping-the-index-fresh, rag-failure-modes, graphrag, agentic-rag.

## Sources and what was reachable
- **arXiv API**: titles and years of all 17 cited arXiv papers checked (all match; Docling needed a second request). Abstract-level claims (what each paper says) were compared with the abstracts I know; only Docling's abstract was read in this session.
- **Anthropic contextual-retrieval page**: fetched; 35% / 49% / 67%, 5.7% to 3.7% / 2.9% / 1.9%, "usually 50-100 tokens", $1.02 per million document tokens, 19 Sept 2024 all confirmed.
- **Microsoft DRIFT blog**: fetched; used to correct the paper blurb.
- **Debezium**: debezium.io is not resolvable from this environment. The claim (log-based CDC) was confirmed from Red Hat's copy of the Debezium user guide via WebSearch; the exact URL in the json stays unverified.
- **Vec2Text** (arXiv 2310.06816): confirmed by search; used for the fix in what-to-store-per-chunk.
- Invented examples (leave policy, shop, Acme, tenancy guide, handbook, models A/B/C) are labelled as examples in each lesson; arithmetic was recomputed (see below).

## Summary of changes (4 fixes, 3 lessons rebuilt)
1. what-to-store-per-chunk: "a vector cannot be turned back into the words" was false (embedding inversion recovers much of the text). Reworded in step 1 narration and scene; step 5 now says vectors need the same care as text, with the source in the footnote.
2. rag-failure-modes: heading said "five places" while the text says four stages; now "four stages".
3. graphrag: DRIFT blurb "sits between local and global" replaced by what Microsoft says (local-search mode that starts from community summaries); URL changed to the canonical www.microsoft.com address.
4. Scene note in what-to-store-per-chunk shortened so it fits the 600px scene; checked visually (desktop and phone, no errors).

## rag--rag-end-to-end
| Claim | Verdict | Source or reason |
|---|---|---|
| RAG = retrieve, then generate; named in a 2020 paper | ok | arXiv 2005.11401 |
| Ingestion steps, same embedding model for query and chunks, grounded prompt, citations | ok | Standard pipeline; teaching consistent |
| Models can overlook the middle of a long context | ok | arXiv 2307.03172 (U-shaped performance) |
| Scores, "20 days" guess, 400 pages, page number | ok | Labelled examples |
| Paper blurbs | ok | Titles, years match |

## rag--ingestion-and-connectors
| Claim | Verdict | Source or reason |
|---|---|---|
| Batch vs event-driven, webhook / change feed, queue, safety-net sweep | ok | Standard practice; no numeric claims |
| 10,000 docs, 12 changed, 09:00 to 02:00 = 17 hours | ok | Labelled example; 17 h computed correctly |
| Hash differs means changed; last-modified can change without content | ok | Reasoning |
| Debezium link: log-based CDC example | unverified (URL) | Page unreachable; description confirmed from Red Hat copy of Debezium docs |
| RAG paper: index to be built and kept current | ok | Paper retrieves from a document index |

## rag--parsing-ocr-and-layout
| Claim | Verdict | Source or reason |
|---|---|---|
| Digital PDF stores text pieces with positions; scans need OCR | ok | Standard |
| OCR gives per-guess confidence; "28" read as "2B" | ok | Labelled example values |
| Layout model labels title, paragraph, table, footer | ok | Matches Docling (DocLayNet) |
| LayoutLM (2019): words and positions | ok | arXiv 1912.13318 |
| Docling (2024): open-source conversion, layout analysis and table structure | ok | Abstract read: DocLayNet layout model, TableFormer |
| Table row "2 to 5 = 28" answer for 3 years | ok | Consistent with the table shown |

## rag--cleaning-and-deduplication
| Claim | Verdict | Source or reason |
|---|---|---|
| Equal hashes = exact copy; near copies need similarity | ok | Standard |
| "14 of 18 = 78%" shared words | ok | Recomputed from the two page texts (case-insensitive, punctuation stripped): 14 shared, 18 in union |
| 1,200 to 900 chunks, 70% limit | ok | Labelled examples |
| MinHash for scale | ok | Standard near-dup method |
| Dedup paper (2021) | ok | arXiv 2107.06499; covers exact and near-dup removal |
| Language detectors weak on short text | ok | Widely documented; not source-checked here |

## rag--chunking-strategies
| Claim | Verdict | Source or reason |
|---|---|---|
| Fixed size, overlap, recursive, structure-aware, semantic descriptions | ok | Standard methods |
| 10-word cut and 2-word overlap shown in scene | ok | Recounted word indices: rule splits at word 10; overlap chunk contains whole rule |
| Semantic bars and cuts (0.30, 0.20 below 0.50) | ok | Cuts match the chunks drawn |
| 62 / 81 / 74% by size, 9,000 tokens | ok | Labelled examples |
| Dense X (2023) compares passages, sentences, propositions | ok | arXiv 2312.06648 |
| RAG paper retrieves passages from a split corpus | ok | Paper splits Wikipedia into 100-word passages (from memory of the paper) |

## rag--parent-child-chunking
| Claim | Verdict | Source or reason |
|---|---|---|
| Search child, return deduplicated parent | ok | Common pattern; no external claim |
| "5 parents of 600 tokens = 3,000" | ok | Arithmetic correct |
| 12 error codes, E4 text | ok | Invented, labelled |
| Papers | ok | Titles/years match |

## rag--contextual-retrieval
| Claim | Verdict | Source or reason |
|---|---|---|
| 35% / 49% / 67% fewer top-20 misses; 5.7 to 3.7 / 2.9 / 1.9% | ok | Anthropic page, quoted |
| Context usually 50-100 tokens; $1.02 per million document tokens | ok | Anthropic page |
| Published September 2024, one vendor's test sets, verify on own data | ok | Page date 19 Sept 2024 |
| 10 chunks x 8,000 tokens = 80,000 | ok | Arithmetic; labelled example |
| Prompt caching and BM25 referred to as covered earlier | ok | Chapters 05 and 10 come earlier |

## rag--choosing-an-embedding-model
| Claim | Verdict | Source or reason |
|---|---|---|
| 1,000,000 x 1,024 x 4 B = 4.1 GB; 384 = 1.5 GB; 3,072 = 12.3 GB | ok | Recomputed (decimal GB, 32-bit floats) |
| 300M tokens at $0.01 / $0.05 / $0.13 per million = $3 / $15 / $39 | ok | Recomputed; "a third of storage, under half the cost" holds (4.1 vs 12.3; 15 vs 39) |
| Different models give incomparable vectors, possibly different length | ok | Standard |
| MTEB (2022) | ok | arXiv 2210.07316 |
| M3-Embedding (2024) multilingual | ok | arXiv 2402.03216 |
| Models A/B/C, scores | ok | Labelled stand-ins |

## rag--what-to-store-per-chunk
| Claim | Verdict | Source or reason |
|---|---|---|
| "A vector cannot be turned back into the words" | fixed | Morris et al. 2023 (arXiv 2310.06816) recover most text from embeddings; reworded, and step 5 warns to treat vectors like text |
| Fields for citing, versioning, access filtering before ranking | ok | Standard practice |
| Never store secrets; metadata may reach prompts and logs | ok | Reasoning |
| Seven Failure Points (2024): missing content, incomplete answers | ok | arXiv 2401.05856 |
| Hotel limit, dates, groups | ok | Invented, labelled |

## rag--query-rewriting
| Claim | Verdict | Source or reason |
|---|---|---|
| Standalone rewrite, multi-query, HyDE, decomposition | ok | Standard; consistent scene numbers (30-day, 14-day, 5 to 7 days) |
| Rewrite-Retrieve-Read (2023), HyDE (2022), self-ask (2022) | ok | arXiv 2305.14283, 2212.10496, 2210.03350 titles and years match |
| Retrieval metrics "covered in" pointer | ok | Pointer only, nothing depends on it |

## rag--hyde-hypothetical-document-embeddings
| Claim | Verdict | Source or reason |
|---|---|---|
| Draft answer embedded; real chunks retrieved; draft discarded | ok | arXiv 2212.10496 |
| Draft may contain false details | ok | Stated in the HyDE abstract |
| "Only one shared word: late" | ok | Checked against the two texts in the scene |
| Rank 7 to 1, three vs five days | ok | Labelled examples |
| Helps less on jargon / exact codes | ok | Reasonable; hedged as "less" |

## rag--grounded-answers-and-citations
| Claim | Verdict | Source or reason |
|---|---|---|
| Grounding, "I don't know", numbered citations, citation check | ok | Standard practice; hedged ("reduce, not remove guessing") |
| Grounded is not the same as correct (stale chunk) | ok | Reasoning |
| ALCE (2023), Self-RAG (2023) | ok | arXiv 2305.14627, 2310.11511 |
| 15 / 25 / 20 days | ok | Invented, labelled |

## rag--keeping-the-index-fresh
| Claim | Verdict | Source or reason |
|---|---|---|
| Hash compare, delete by doc ID then insert, pending/active/retired status | ok | Standard pattern; hedged as store-dependent |
| RAG paper: index can be hot-swapped without retraining | ok | Paper section on index hot-swapping (from memory) |
| 20 to 25 days, 100 chunks, 3 vs 4 chunks | ok | Invented, consistent with quiz |
| Seven Failure Points | ok | arXiv 2401.05856 |

## rag--rag-failure-modes
| Claim | Verdict | Source or reason |
|---|---|---|
| Heading "five places" vs "four stages" | fixed | Now "four stages" everywhere |
| Lost in the middle: start and end used better | ok | arXiv 2307.03172 |
| Seven Failure Points collected from three RAG systems | ok | Paper's three case studies |
| Rank 14, top 5, dates, Alex | ok | Invented, labelled |

## rag--graphrag
| Claim | Verdict | Source or reason |
|---|---|---|
| Entities and relations, communities, community reports, local vs global | ok | arXiv 2404.16130 |
| "At least one LLM call per chunk"; 1,040 calls | ok | Labelled example (1,000 chunks + 40 communities), caveat in footnote |
| DRIFT "sits between local and global" | fixed | Microsoft blog: local-search method that begins from community summaries |
| DRIFT URL | fixed | Canonical www.microsoft.com URL, fetched |
| "Knowledge graphs covered later" pointer | ok | Nodes, edges, entities explained inline |

## rag--agentic-rag
| Claim | Verdict | Source or reason |
|---|---|---|
| Retrieval as a tool; loop; step limit and no-new-results stop | ok | Matches Chapter 07 content |
| 1 call and 1 search vs 3 calls and 2 searches | ok | Labelled "this one example"; consistent with scene |
| Self-RAG, ReAct, Agentic RAG survey | ok | arXiv 2310.11511, 2210.03629, 2501.09136 |

## Not verified or left as is
- Debezium URL (unreachable); Related lists name later-chapter topics (Golden datasets, Retrieval metrics, Knowledge graphs, PII redaction); I left them as cross-links, since narration defines terms inline.
- Architect answers use "golden question set" before the Evaluation chapter; left as interview phrasing.
- Abstract-level claims for papers other than Docling and Vec2Text were not re-read this session.
