# Fact-check: 10-vector-search (14 lessons)

Method: all narration, quiz, reference cards and scene labels were read. All 13 arXiv papers were resolved with the arXiv API and titles and years match the citations. pgvector README, the DiskANN abstract (via WebSearch), the RRF paper metadata and the OWASP and Azure pages (via WebSearch) were checked. WebFetch could not reach proceedings.neurips.cc, genai.owasp.org, learn.microsoft.com and research.google (DNS blocked), so those rest on WebSearch excerpts. All computed numbers (cosines, BM25, RRF, hops, recall, GB sizes) were recomputed in node from the scene data. 9 lessons were edited and rebuilt, and checked at 1280px and 390px with no errors.

Papers verified on arXiv (title and year match): Faiss 1702.08734, DPR 2004.04906, ANN-Benchmarks 1807.05614, HNSW 1603.09320, FreshDiskANN 2105.09613, BEIR 2104.08663, ACORN 2403.04871, VDBMS survey 2310.14021, BERT re-ranking 1901.04085, Sentence-BERT 1908.10084, SPLADE 2107.05720, ColBERT 2004.12832, ColBERTv2 2112.01488. Product quantization DOI 10.1109/TPAMI.2010.57 and BM25 DOI 10.1561/1500000019: known (Jegou et al. 2011; Robertson and Zaragoza 2009), not fetched.

## What a vector database is
| Claim | Verdict | Source / reason |
|---|---|---|
| Record = id, vector, text, metadata; upsert; collection with fixed vector length | ok | Standard definitions |
| Cosine 0.987 and 0.842 for the 3-number example | ok | Recomputed |
| Faiss and DPR papers | ok | arXiv titles resolved |
| "(see Choosing a vector store)" | fixed | Forward reference removed |

## Exact (flat) vs approximate search
| Claim | Verdict | Source / reason |
|---|---|---|
| 1,000,000 x 768 = 768,000,000 multiplications | ok | Arithmetic |
| Index compares 24 of 96 (a quarter), recall 4 of 5 = 80%, missed vector 53 | ok | Recomputed from the dots |
| 10,000 of 1,000,000 compared; bar 1% (4.8 of 480 px) | ok | Arithmetic, labelled illustrative |
| Recall vs effort rows (80, 95, 99%) | ok | Labelled example numbers |
| ANN-Benchmarks, HNSW papers | ok | arXiv |

## HNSW
| Claim | Verdict | Source / reason |
|---|---|---|
| Walk: 10 hops, 22 of 60 dots flat; layered 3 hops, 13 dots; finds true nearest (18) | ok | Recomputed |
| Layers 4 / 14 / 60; upper layers a random sample | ok | Scene note says dots are spread out, real HNSW is random |
| Vectors 3.07 GB; layer-0 links 0.13 GB at M=16 (2 x M links at layer 0) | ok | Arithmetic; layer 0 holds up to 2M links per HNSW paper |
| ef at build and query time are separate settings | ok | efConstruction / efSearch |
| pgvector, OpenSearch, Qdrant, Weaviate offer HNSW | ok | Known; pgvector README checked |
| Deletes and filters can leave the graph harder to search | unverified (known) | Widely reported, softened with "can" |

## IVF and product quantization
| Claim | Verdict | Source / reason |
|---|---|---|
| k-means lists, nprobe 1 compares / finds, nprobe 2 | ok | Recomputed from the dots |
| 768 numbers x 4 B = 3,072 B; 8 codes = 8 B; 384x smaller; 8 x 256 = 2,048 table entries | ok | Arithmetic |
| 10,000 of 1,000,000 compared; 8 MB of PQ codes vs 3.07 GB | ok | Arithmetic |
| "Bars are to scale" | fixed | PQ bar is drawn at a 2 px minimum (true 1.25 px); text now says so, second line shortened |
| pgvector IVFFlat has lists and probes | ok | pgvector README |
| PQ paper, Faiss paper | ok | DOI known; arXiv resolved |

## On-disk indexes (DiskANN)
| Claim | Verdict | Source / reason |
|---|---|---|
| 1e9 x 768 x 4 B = 3,072 GB, 48 times 64 GB RAM | ok | Arithmetic |
| PQ codes 32 B each = 32 GB; record 3,072 + 256 = 3,328 B fits one 4 KB block | ok | Arithmetic, labelled example settings |
| Billion points on one workstation, 64 GB RAM plus SSD; compressed vectors in RAM, graph and full vectors on SSD | ok | DiskANN abstract (via WebSearch excerpt) |
| Walk reads one record per hop, final re-rank with exact distances already read | ok | Matches paper design |
| SSD random read about 0.1 ms, RAM about 0.0001 ms; 20 reads = 2 ms | ok | Labelled rough orders of magnitude and example |
| Graph is called Vamana | ok | DiskANN paper |
| "A few milliseconds" | ok | Abstract: under 3 ms mean latency at 95%+ 1-recall@1 on SIFT1B (body text says under 5 ms) |
| FreshDiskANN adds inserts and deletes | ok | arXiv 2105.09613 |
| NeurIPS PDF link | unverified (hash seen in search result "papers.nips.cc/paper/2019/hash/09853c7f..."; PDF host not reachable) | Hash matches |

## Keyword search: inverted index, TF-IDF, BM25
| Claim | Verdict | Source / reason |
|---|---|---|
| IDF reset 0.88 (2 of 5), the 0.29 (4 of 5), password 0.54 | ok | Recomputed, Lucene-style IDF formula as shown |
| BM25 scores D1 1.83, D2 1.61, D4 0.90, D3 0.38, D5 0.35 with k1 1.2, b 0.75 | ok | Recomputed; avg length 6.8 |
| Saturation and length normalisation explain D4 and D1 vs D2 | ok | BM25 definition |
| Stemming turns resetting and resets into reset | ok | Porter-style rules |
| "Best article" D1 for the query "I forgot how to log in" | fixed | D2 shares "how" and "to"; label now "Matching article" (the right article D1 scores 0) |
| Elasticsearch, OpenSearch, Solr are Lucene-based | ok | Known |
| BM25 reference (Robertson and Zaragoza), BEIR | ok | DOI known; arXiv resolved |

## Hybrid search and RRF
| Claim | Verdict | Source / reason |
|---|---|---|
| RRF = sum of 1 / (k + rank), k = 60 | ok | Cormack et al. SIGIR 2009 (k = 60 fixed in pilot, per search excerpt) |
| B = 2/62 = 0.0323 beats A 0.0320; weighted keyword x2 puts A first | ok | Recomputed |
| "Vector similarity stays between -1 and 1" | fixed | Only true for cosine; now says cosine similarity |
| "Covered in Retrieval metrics" | fixed | Forward reference (chapter 13) removed |
| Azure AI Search and Elasticsearch support RRF | ok | Known; Azure doc not fetched |
| RRF paper link | fixed | research.google slug unverified; replaced by the author PDF plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf (seen in search results) |

## Metadata and filtering
| Claim | Verdict | Source / reason |
|---|---|---|
| Post-filter "0 left" on the running example | fixed | The step 1 top 3 contains one version-3 English chunk, so post-filter leaves 1; scene and narration corrected |
| Pre-filter keeps the result count; tight filters need care | ok | pgvector README, ACORN abstract |
| ACORN, VDBMS survey | ok | arXiv titles resolved |
| Filter percentages (50, 5, 0.1%) | ok | Labelled examples |

## Security trimming
| Claim | Verdict | Source / reason |
|---|---|---|
| Store allowed groups per chunk; identity from sign-in; filter inside the search | ok | OWASP LLM08:2025 (permission-aware stores, partitioning), Azure security filter pattern |
| Prompt instructions are not access control | ok | OWASP guidance |
| OWASP link | ok (note) | 2025 edition exists at that URL; a 2026 edition renumbers it LLM09:2026. Page itself not fetched (DNS), confirmed via WebSearch |
| Azure link | ok (note) | Page exists per WebSearch; Azure now also has a preview native ACL option, the lesson shows the filter pattern, which is still documented |
| Stale permissions as main risk | ok | Design reasoning, labelled example timeline |

## Reranking
| Claim | Verdict | Source / reason |
|---|---|---|
| Bi-encoder separate vectors, cross-encoder reads both, one pass per candidate | ok | Sentence-BERT, Nogueira and Cho 2019 |
| Sorted order after rerank scores (0.96, 0.20, 0.15, 0.12, 0.08) | ok | Recomputed |
| Latency 20 / 150 / 900 ms, funnel 1,000,000 to 50 to 5 | ok | Labelled examples |
| Papers 1901.04085, 1908.10084 | ok | arXiv |

## Dense, sparse and multi-vector
| Claim | Verdict | Source / reason |
|---|---|---|
| Cosine "0.97" and "0.40" for the 8-number vectors | fixed | Recomputed 0.98 and 0.47 |
| Index size "medium" for sparse | fixed | Learned sparse indexes are often smaller than dense ones; now "varies" |
| SPLADE vocabulary about 30,000 word pieces; learned weights and expansion | ok | SPLADE (BERT WordPiece 30,522) |
| ColBERT one vector per token, sum of best matches (MaxSim); 0.9 + 0.8 + 0.7 = 2.4 | ok | ColBERT paper; arithmetic |
| ColBERTv2 compresses the index | ok | arXiv 2112.01488 |
| DPR one vector per passage | ok | arXiv 2004.04906 |

## Vectors inside Postgres (pgvector)
| Claim | Verdict | Source / reason |
|---|---|---|
| Operators <=> cosine, <-> L2, <#> negative inner product | ok | pgvector README |
| HNSW: better speed and recall, slower build, more memory, can be built on an empty table; IVFFlat faster build, less memory, build after load | ok | README |
| hnsw.ef_search 40 and ivfflat.probes; filter applied after index scan; 10% of rows gives about 4 of 40 | ok | README (same worked example) |
| Iterative scans since 0.8.0; partitioning for tenants | ok | README |
| "Compare options in Choosing a vector store" | fixed | Forward reference removed |

## Text similarity toolkit
| Claim | Verdict | Source / reason |
|---|---|---|
| Jaccard 0.71 (C) vs 0.22 (B) | ok | Recomputed |
| Cosine 0.74 / 0.62 and cross-encoder 0.91 / 0.12 | ok | Labelled examples |
| Sentence-BERT compared with cross-encoders | ok | Paper discusses cross-encoder cost |
| "Covered in LLM-as-judge" and "later in the course" | fixed | Forward references removed (term is explained inline) |

## Choosing a vector store
| Claim | Verdict | Source / reason |
|---|---|---|
| 2,000,000 x 768 x 4 = 6.1 GB; two replicas 12.3 GB; 200,000,000 = 614 GB | ok | Arithmetic |
| "Memory is usually the largest cost of a vector index" | fixed | Softened to in-memory indexes |
| Feature matrix by store type | ok | Labelled qualitative, "check each product" |
| pgvector and DiskANN papers | ok | README fetched; DiskANN abstract via search |

## Teaching checks
Running examples are consistent per lesson, steps answer the previous question, terms are explained inline (RAG, SSD, k-means, stemming, cross-encoder). Remaining soft pointers: "next lessons" in lessons 1 to 3 and "RAG, covered later" in the lesson 1 reference card; these promise content but nothing depends on it. Lesson 1 reference card mentions Faiss and lesson 5 Vamana only as named examples.

## Not verified
Text of research.google RRF page, OWASP page, Azure page and the NeurIPS PDF (hosts blocked; only search excerpts); the PQ and BM25 DOI landing pages; exact full-text numbers in the DiskANN body. Real-world figures such as SSD latency are labelled rough orders of magnitude in the lesson.
