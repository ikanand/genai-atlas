# Fact-check: chapters 15-integration-deployment (12 lessons) and 16-ai-frontends (5 lessons)

## Sources and what was reachable
- arXiv API: titles of all 13 cited papers match (2309.06180, 2305.05176, 2406.18665, 2402.14905, 2311.04934, 2411.05276, 2312.07104, 2403.02310, 2401.09670, 2304.09848, 2305.14627, 2207.05221, 2307.03172). Blurbs were compared with the abstracts as I know them; abstracts were not re-read this session.
- Direct fetch of MDN, Microsoft Learn, RFC editor, OWASP, Kubernetes, PAIR, OpenAI, Anthropic docs, Hugging Face failed (hosts not allowed in this session). WebSearch worked for OpenAI Batch (50 percent, 24h window confirmed in OpenAI docs and FAQ), Anthropic Message Batches (50 percent, under 24h, confirmed in Anthropic announcement) and TGI maintenance mode (HF docs and README per search snippets; HF page not fetched).
- Link targets that stay **unverified** (page not opened): RFC 6585, Azure async-request-reply / retry / throttling / multitenant pages, MDN 202 / SSE / AbortController / CORS, OWASP LLM Top 10, Kubernetes HPA, Google PAIR guidebook, llama.cpp (github returned 403 to curl). All are well-known, long-lived URLs and the descriptions match what those pages are, but I did not read them.
- All arithmetic was recomputed (see tables). Invented examples are labelled "example" in each lesson.

## Summary of changes (5 fixes, 4 lessons rebuilt)
1. serving-engines: TGI described without its status; Hugging Face now lists it as in maintenance mode. Added one sentence (step 4) pointing to vLLM or SGLang for new projects.
2. streaming-ui: "writes a few tokens at a time" corrected to one token at a time; json answer no longer asserts a first-token time "under a second" as fact.
3. securing-the-front-end: CORS only restricts browsers, not other clients; step 4 now says so, so a beginner does not treat it as authentication.
4. showing-sources-and-uncertainty (json): "I do not trust self-reported confidence" softened to weak evidence, matching the narration and the cited paper (which finds models partly calibrated).
Rebuilt the four; engines and securing re-checked on desktop and phone, no errors.

Not changed, for the owner: the "Referenced by" lists (`by`) in several jsons do not match the inverse of "Related" (for example Multi-tenant design lists On-device models; Prompt cache lists AI gateway). They may be curriculum-level links, so I left them. Forward pointers ("covered in the Inference optimization chapter", "see Latency percentiles") appear in footnotes of serving-engines and serving-metrics; each concept is also explained in place, so I left them.

## integration-deployment--prompt-cache-vs-semantic-cache
| Claim | Verdict | Source or reason |
|---|---|---|
| Prefix cache reuses work on identical start; answer still fresh; matches from first token to first difference | ok | Standard behaviour of provider prompt caching |
| Providers often need a minimum length, discount cached tokens, caches expire after a short time | ok | Matches provider docs as I know them; not re-fetched |
| Semantic cache: embedding similarity vs threshold; 0.93 / 0.88 / 0.62, 0.90 | ok | Labelled examples |
| Stale answer 14 vs 30 days | ok | Labelled example |
| Papers 2311.04934, 2411.05276 | ok | Titles and years match arXiv |

## integration-deployment--ai-gateway
| Claim | Verdict | Source or reason |
|---|---|---|
| Gateway = proxy holding provider keys, per-team limits, balancing, cache, logs | ok | Standard design |
| 429 = too many requests | ok | RFC 6585 (page unverified, fact well known) |
| 100,000 limit, 70/30 split, log rows | ok | Labelled examples |
| Single point of failure, extra hop | ok | Reasoning |

## integration-deployment--model-routing-and-fallbacks
| Claim | Verdict | Source or reason |
|---|---|---|
| Router by rules or classifier; health checks; failover; probe after pause | ok | Standard circuit-breaker pattern |
| 3 failures, 30 seconds | ok | Labelled examples |
| FrugalGPT cascade; RouteLLM strong/weak routers | ok | arXiv titles and years match |
| "You met the trade-off in Small vs large routing" | ok | That lesson is in chapter 06, earlier |

## integration-deployment--serving-engines
| Claim | Verdict | Source or reason |
|---|---|---|
| Engine loads weights once, API, batching, memory management | ok | Standard |
| vLLM: continuous batching, paged memory, OpenAI-compatible API | ok | arXiv 2309.06180 |
| SGLang keeps prompt starts in a tree (RadixAttention) | ok | arXiv 2312.07104 |
| TGI is Hugging Face's server | fixed | Added: now in maintenance mode (search of HF docs/README; page not fetched) |
| Ollama runs models locally with one command | ok | Well known |
| User C waits 8 s, bar values | ok | Labelled examples |

## integration-deployment--serving-metrics-time-to-first-token-throughput-and-latency
| Claim | Verdict | Source or reason |
|---|---|---|
| TTFT includes queue and prompt reading | ok | Standard definition; DistServe 2401.09670 |
| 120 tokens / 3.0 s = 40 tok/s; 0.6 + 3.0 = 3.6 s | ok | Recomputed |
| Throughput up, per-user speed down | ok | Sarathi-Serve 2403.02310 |
| P50 3 s, P95 8 s, 100 requests | ok | Labelled example; definitions correct |

## integration-deployment--gpu-vs-api-cost
| Claim | Verdict | Source or reason |
|---|---|---|
| 40M x $1/M x 30 = $1,200 | ok | Recomputed |
| 129.6M tokens/day = 1,500 tok/s x 86,400 s | ok | Recomputed |
| Break-even 60M/day = 46% of capacity | ok | 60/129.6 = 46.3% |
| Cost per million at 100/50/30% busy: $0.46 / $0.93 / $1.54 | ok | 60/(0.463x...) recomputed |
| 40M/day: 31% busy, $1.50; 100M/day: 77% busy, $0.60 | ok | Recomputed |
| Two servers: $120/day, $1.20 per million at 100M | ok | Recomputed |
| PagedAttention raises tokens per GPU | ok | arXiv 2309.06180 |

## integration-deployment--load-balancing-and-autoscaling
| Claim | Verdict | Source or reason |
|---|---|---|
| Round robin can overload one replica; shortest queue evens waiting | ok | Standard load-balancing reasoning |
| New replica must load model (minutes); scale to zero causes cold start | ok | Standard; 120 s labelled example |
| Autoscaler on queue length or utilisation | ok | Kubernetes HPA (page unverified) |
| Demand numbers, 40 requests per replica | ok | Labelled examples |

## integration-deployment--quotas-and-capacity
| Claim | Verdict | Source or reason |
|---|---|---|
| TPM plus RPM quotas; some providers count max output | ok | Provider docs as known; not re-fetched |
| 300 x 3,000 = 900,000 TPM; 500,000 / 900,000 = 56% | ok | Recomputed |
| Backoff doubling with jitter; use Retry-After if given | ok | Standard; Azure Retry pattern (unverified page) |
| Quotas per region/deployment; two regions = 1,000,000 | ok | Arithmetic; per-region quotas are common (Azure, others) |
| 70 to 80 percent headroom | ok | Labelled rule of thumb |
| Provisioned capacity billed hourly even if idle | ok | Describes Azure PTU style; stated as varying by provider |

## integration-deployment--batch-inference
| Claim | Verdict | Source or reason |
|---|---|---|
| Upload file, 24h window, download results | ok | OpenAI Batch docs/FAQ (via search) |
| Discount around half | ok | OpenAI and Anthropic announcements say 50 percent (via search) |
| 100,000 x 300 = 30M tokens = $30, $15 batch | ok | Recomputed |
| Results out of order, match by ID | ok | OpenAI uses custom_id and states order is not guaranteed |
| Anthropic doc URL (docs.anthropic.com) | unverified | Search found the page under that host; may redirect |

## integration-deployment--async-pipelines-for-long-ai-jobs
| Claim | Verdict | Source or reason |
|---|---|---|
| 202 Accepted + job ID, poll, queue, workers, webhook with signature, dead-letter queue | ok | Azure async request-reply pattern, MDN 202 (pages unverified; pattern standard) |
| Web requests time out around a minute | ok | Labelled "examples; depends on your proxies" |
| 4 minutes, 6 chunks, 3 of 6 | ok | Labelled examples |

## integration-deployment--multi-tenant-design
| Claim | Verdict | Source or reason |
|---|---|---|
| Isolation levels: filter, index per tenant, deployment per tenant | ok | Azure multitenant guidance (page unverified) |
| Tenant from sign-in, not text | ok | Standard security practice |
| 250,000 of 1,000,000; 20 s vs 2 s | ok | Labelled examples |
| OWASP LLM Top 10 includes sensitive information disclosure | ok | Known list entry; page not fetched |

## integration-deployment--on-device-models
| Claim | Verdict | Source or reason |
|---|---|---|
| 70B x 2 B = 140 GB, 7B = 14 GB, 3B = 6 GB | ok | Recomputed |
| 8-bit 3 GB, 4-bit 1.5 GB | ok | Recomputed |
| GGUF is the llama.cpp format | ok | llama.cpp project (GitHub 403 to curl; well known) |
| MobileLLM paper on sub-billion models for devices | ok | arXiv 2402.14905 |
| Quantization explained in place | ok | No forward dependency on chapter 21 |

## ai-frontends--streaming-ui
| Claim | Verdict | Source or reason |
|---|---|---|
| Model writes tokens one at a time | fixed | Was "a few tokens" |
| SSE is a one-way stream; fetch streams also work | ok | MDN (page unverified) |
| Stop must also stop server work; depends on provider | ok | Hedged in footnote |
| 8 s, 0.5 s | ok | Labelled examples |
| json answer "first token under a second" | fixed | Reworded to "first words appear quickly" |

## ai-frontends--showing-sources-and-uncertainty
| Claim | Verdict | Source or reason |
|---|---|---|
| Studies found many generated statements not fully supported by cited sources | ok | arXiv 2304.09848 (Liu et al.: about half of sentences fully supported, from memory of the abstract) |
| Citation benchmark | ok | arXiv 2305.14627 |
| Model confidence is weak evidence | fixed (json) | arXiv 2207.05221 finds partial calibration; wording softened |
| Build citations from retrieved docs, verify support | ok | Reasoning, consistent with the above |

## ai-frontends--collecting-feedback
| Claim | Verdict | Source or reason |
|---|---|---|
| One-click thumbs, reason picker, log prompt version/model/sources | ok | Standard practice |
| Votes are a biased sample | ok | Reasoning |
| PAIR guidebook covers feedback | unverified | Page not opened; well-known guide |
| Counts and policy example | ok | Labelled examples |

## ai-frontends--chat-state-and-history
| Claim | Verdict | Source or reason |
|---|---|---|
| Model stateless; app stores and resends history | ok | Standard API behaviour |
| 500 + 400 + 1,200 = 2,100 of 8,000 tokens | ok | Recomputed from scene |
| 9,000 untrimmed, 8,000 window | ok | Labelled examples |
| Lost in the Middle supports trimming | ok | arXiv 2307.03172 |
| Sessions tied to user | ok | Standard security |

## ai-frontends--securing-the-front-end
| Claim | Verdict | Source or reason |
|---|---|---|
| Anything in the browser is readable; keys server-side | ok | Standard |
| Short-lived token verified every request; backend proxy adds key and limits | ok | Standard |
| Render model output as text/sanitised | ok | OWASP LLM Top 10, improper output handling (page not fetched) |
| CORS restricts which sites may call | fixed | Now states it only limits browsers |
| MDN CORS link path (/Guides/CORS) | unverified | Page not opened |
