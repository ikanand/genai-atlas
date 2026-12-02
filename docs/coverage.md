# Coverage check: external topic lists vs this curriculum

Source: eight topic lists shared by the project owner (LLM fundamentals, RAG, AI agents, Evals, AI system design, AI security, Backend). Each item below points to the lesson that covers it. Every item is covered; items marked **(new)** were added in curriculum v4. Lesson names are exact topic names in `data/curriculum.json`.

## LLM fundamentals
| Item | Lesson |
|---|---|
| Tokenization | Token; Tokenizer (BPE) |
| Transformer architecture | Transformer |
| Self-attention | Attention |
| Context windows | Context window |
| KV cache | KV cache |
| Temperature and top-p | Temperature; top_p (nucleus sampling) |
| System prompts | System prompt |
| Few-shot prompting | Few-shot examples |
| Chain of thought | Chain-of-thought |
| Reasoning models | Reasoning models |
| Structured outputs | Structured outputs |
| Prompt caching | Prompt caching |
| Token pricing | Token; Token cost control (sub-topics: pricing per million tokens, budgets) |
| Hallucinations | Hallucination |
| Multimodal inputs | Multimodality |
| Fine-tuning with LoRA / QLoRA | LoRA and QLoRA |
| Quantization | Quantization |
| Distillation | Distillation |
| Open vs closed models | Open vs closed weights |

## RAG
| Item | Lesson |
|---|---|
| Embeddings | Embedding |
| Cosine similarity | Similarity and distance |
| Chunking strategies | Chunking strategies |
| Vector databases | What a vector database is |
| pgvector | Vectors inside Postgres (pgvector) **(new)** |
| HNSW indexes | HNSW |
| Metadata filtering | Metadata and filtering |
| BM25 keyword search | Keyword search: inverted index, TF-IDF, BM25 |
| Hybrid search | Hybrid search and RRF |
| Reranking | Reranking |
| Query rewriting | Query rewriting |
| HyDE | HyDE (hypothetical document embeddings) **(new)** |
| Contextual retrieval | Contextual retrieval **(new)** |
| Parent-child chunking | Parent-child chunking **(new)** |
| Document parsing | Parsing, OCR and layout |
| Citations | Grounded answers and citations |
| GraphRAG | GraphRAG |
| Agentic RAG | Agentic RAG |
| Recall@k | Retrieval metrics |
| MRR and nDCG | Retrieval metrics |

## AI agents
| Item | Lesson |
|---|---|
| Tool calling | How tool calling works |
| The agent loop | The agent loop **(new)** |
| ReAct pattern | ReAct |
| Planning | Planning **(new)** |
| Reflection | Reflection |
| Short-term and long-term memory | Memory types; Building long-term memory |
| MCP servers and clients | Server features; Client features |
| Agent skills | Agent skills |
| Multi-agent handoffs, orchestrator-worker | Orchestrator-worker and handoffs **(new)**; Multi-agent systems |
| LangGraph, OpenAI Agents SDK | Framework or plain SDK (graph frameworks and vendor SDKs as examples) |
| State and checkpoints | State and checkpoints **(new)** |
| Human in the loop | Human-in-the-loop |
| Context engineering | Prompt vs context vs harness engineering; Context management |
| Context compaction | Compaction |
| Stop conditions | Loop control and limits |
| A2A protocol | Agent-to-agent protocols (A2A) **(new)** |

## Evals
| Item | Lesson |
|---|---|
| Golden datasets | Golden datasets |
| Error analysis | Error analysis **(new)** |
| LLM as a judge | LLM-as-judge |
| Pairwise comparison, rubric scoring | Pairwise comparison and rubric scoring **(new)** |
| Faithfulness, answer relevance, context precision | RAG evaluation: faithfulness, relevance, context precision **(new)** |
| Tool call accuracy | Tool call accuracy **(new)** |
| Trajectory evals | Trajectory evaluation |
| Regression evals in CI | Regression tests and eval gates |
| A/B testing prompts | Online A/B evaluation |
| Human labeling | Human labeling **(new)** |
| Synthetic test data | Synthetic test data **(new)** |
| Tracing, Langfuse | Tracing; Observability tool landscape (tools as examples) |
| OpenTelemetry for LLMs | OpenTelemetry for GenAI |
| P95 latency | Latency percentiles (P50, P95, P99) **(new)** |
| Cost per request | Cost tracking |
| User feedback loops | Feedback loops |

## AI system design
| Item | Lesson |
|---|---|
| Model routing, fallbacks | Model routing and fallbacks |
| Semantic caching | Prompt cache vs semantic cache |
| Prefix caching | Prompt caching; Prompt cache vs semantic cache |
| Token budgets | Token cost control |
| Streaming responses | Streaming |
| Time to first token, throughput vs latency | Serving metrics: time to first token, throughput and latency **(new)** |
| Inference serving with vLLM | Serving engines |
| Continuous batching, PagedAttention, speculative decoding | Continuous batching; PagedAttention; Speculative decoding |
| GPU vs API cost | GPU vs API cost **(new)** |
| Batch inference | Batch inference **(new)** |
| Async job pipelines | Async pipelines for long AI jobs **(new)** |
| Provider rate limits | Rate limits, retries and timeouts |
| Multi-tenant design | Multi-tenant design **(new)** |
| RAG vs fine-tuning | Prompt, RAG or fine-tune? |
| Context window management | Context management |
| Cost optimization | Cost optimization playbook **(new)** |

## AI security
| Item | Lesson |
|---|---|
| Prompt injection, indirect | Prompt injection: direct and indirect |
| Jailbreaks | Jailbreaks |
| OWASP Top 10 for LLMs | OWASP Top 10 for LLM applications **(new)** |
| Input guardrails | Guardrails |
| Output validation | Validating output |
| PII redaction | PII redaction |
| Data leakage | Data leakage and exfiltration |
| Least-privilege tools | Least-privilege tools |
| Tool sandboxing | Sandboxed execution |
| Secrets management, API key rotation | Secrets management and key rotation **(new)** |
| Authorization for agents | Authorization for agents **(new)** |
| Human approval for actions | Human-in-the-loop |
| Content moderation | Content moderation |
| Data poisoning | Data poisoning **(new)** |
| Access control in RAG | Security trimming |
| MCP server trust | MCP security risks |
| Audit logging | Audit logs |
| Red teaming | Red teaming |

## Backend
| Item | Lesson |
|---|---|
| REST APIs | REST APIs **(new)** |
| HTTP and status codes | HTTP and status codes **(new)** |
| Async and await | Async and await **(new)** |
| Streaming with SSE, WebSockets | Streaming; Streaming UI |
| Authentication with JWT | Authentication with JWT **(new)** |
| OAuth 2.0 | OAuth 2.0 **(new)** |
| SQL vs NoSQL | SQL vs NoSQL **(new)** |
| Database indexing | Database indexing **(new)** |
| Transactions and ACID | Transactions and ACID **(new)** |
| Caching with Redis | Caching with Redis **(new)** |
| Message queues | Message queues **(new)** |
| Background jobs | Background jobs **(new)** |
| Rate limiting | Rate limiting **(new)** |
| Idempotency keys | Idempotency keys **(new)** |
| Retries with backoff | Rate limits, retries and timeouts |
| File uploads to S3 | File uploads to object storage **(new)** |
| Pagination | Pagination **(new)** |
| Input validation with Pydantic | Input validation with schemas (Pydantic) **(new)** |
| Logging and monitoring | Application logging and metrics **(new)**; Observability |
