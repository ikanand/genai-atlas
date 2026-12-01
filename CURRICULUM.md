# GenAI Curriculum (generated from data/curriculum.json, do not edit by hand)

20 modules · 197 topics · 40 key papers. Levels: 🟢 Beginner · 🟡 Intermediate · 🔴 Advanced. ⚠️ = verify sources before writing.

## 00. Start here: How to learn and how to answer

| Topic | What it is | Level |
|---|---|---|
| The architect answer pattern | Answer every question as What, How, With what, Why, Risks and operations; the How is what shows real understanding. | 🟢 Beginner |
| AI jargon map | Prompt, context and harness engineering, agentic vs agent, RAG vs search: what each term covers and where they overlap. | 🟢 Beginner |
| Glossary | One-line plain definitions of every term on the site, linked to its page. | 🟢 Beginner |

## 01. Foundations: What an LLM is made of

| Topic | What it is | Level |
|---|---|---|
| Token | A small chunk of text, often part of a word, that the model reads and writes; usage and cost are counted in tokens. | 🟢 Beginner |
| Tokenizer (BPE) | The algorithm that splits text into tokens by merging frequent character pairs; why 'unbelievable' may be 3 tokens. | 🟡 Intermediate |
| Vector | An ordered list of numbers; it places something as a point in a space with many dimensions. | 🟢 Beginner |
| Embedding | A vector made by a model so that texts with similar meaning land close together. | 🟢 Beginner |
| Similarity and distance | How closeness between vectors is measured: cosine similarity, dot product, Euclidean distance. | 🟢 Beginner |
| Semantic search | Search by meaning: embed the query, then return the stored items whose embeddings are nearest. | 🟢 Beginner |
| How an LLM generates text | It predicts a probability for every possible next token, picks one, appends it and repeats. | 🟢 Beginner |
| Transformer | The neural network design behind LLMs: stacked attention and feed-forward layers. | 🟡 Intermediate |
| Attention | Lets each token look at every other token and decide how much each one matters (query, key, value). | 🟡 Intermediate |
| Positional encoding | Tells the model the order of tokens (sinusoidal, learned, RoPE). | 🟡 Intermediate |
| Context window | The most tokens a model can handle in one call, prompt and answer together. | 🟢 Beginner |
| Mixture of experts | Each token is sent to a few expert sub-networks, so the model is big but each step is cheap. | 🔴 Advanced |
| Scaling laws | Measured rules for how quality improves with more parameters, data and compute. | 🟡 Intermediate |

## 02. Model behavior: How models are trained and why they act as they do

| Topic | What it is | Level |
|---|---|---|
| Pretraining | Learning to predict the next token on a huge amount of text; gives knowledge but not manners. | 🟢 Beginner |
| Post-training | Instruction tuning and preference tuning that turn a base model into a helpful assistant. | 🟡 Intermediate |
| Knowledge cutoff | The date the training data ends; the model does not know later facts unless you give them. | 🟢 Beginner |
| Reasoning models | Models trained to think step by step internally before they answer. | 🟡 Intermediate |
| Test-time compute | Spending more compute when answering (longer thinking, several tries) to get better results. | 🟡 Intermediate |
| Multimodality | One model that takes or produces images, audio or video as well as text. | 🟡 Intermediate |
| Hallucination | A fluent answer that is false or not supported by the sources; why it happens, how to detect and reduce it. | 🟢 Beginner |

## 03. Generation parameters: The knobs on every LLM call

| Topic | What it is | Level |
|---|---|---|
| Temperature | Scales randomness when picking the next token: near 0 is consistent, near 1 is varied. | 🟢 Beginner |
| top_p (nucleus sampling) | Only sample from the smallest set of tokens whose probabilities add up to p. | 🟢 Beginner |
| top_k | Only sample from the k most likely tokens; not offered by every provider. | 🟢 Beginner |
| Max tokens and stop sequences | Limit how long the answer can be, and strings that end it early. | 🟢 Beginner |
| Frequency and presence penalty | Lower the chance of repeating tokens already used, by count or at all. | 🟡 Intermediate |
| Seed and determinism | A seed makes sampling repeatable; output is still not fully deterministic, even at temperature 0. | 🟡 Intermediate |
| logprobs | Returns the probability of each output token; measures confidence, it is not a randomness setting. | 🟡 Intermediate |
| Reasoning effort | On many reasoning models, a single effort setting replaces temperature and similar knobs. | 🟡 Intermediate |
| Choosing settings by task | Low temperature for extraction, classification, code, tool calls and RAG; higher for brainstorming. | 🟢 Beginner |

## 04. Model selection: Picking the right model for the job

| Topic | What it is | Level |
|---|---|---|
| Model choice criteria | Quality on your own test set, cost per token, latency, context window, modalities, region. | 🟢 Beginner |
| Open vs closed weights | Self-host and customise an open model, or call a managed closed model; what you gain and give up. | 🟢 Beginner |
| Benchmarks vs your own test set | Public scores show general ability; only your own examples show fit for your task. | 🟡 Intermediate |
| Small vs large routing | Send easy requests to a small cheap model and hard ones to a large one. | 🟡 Intermediate |
| Prompt, RAG or fine-tune? | Decision guide: prompt first, RAG for knowledge, fine-tune for behaviour, format or cost. | 🟡 Intermediate |

## 05. Prompt engineering: Steering the model with input

| Topic | What it is | Level |
|---|---|---|
| System prompt | Top-level instructions that set the role, rules and output format. | 🟢 Beginner |
| Few-shot examples | Worked examples in the prompt that show what good output looks like. | 🟢 Beginner |
| Chain-of-thought | Asking the model to reason step by step before the final answer. | 🟢 Beginner |
| Structured outputs | Forcing the answer to match a JSON schema so code can rely on it. | 🟢 Beginner |
| Prompt structure | Role, rules, context before the question, task split into steps, clear output format. | 🟢 Beginner |
| Self-consistency | Generate several reasoning paths and take the majority answer. | 🟡 Intermediate |
| Meta-prompting | Using an LLM to write or improve prompts. | 🟡 Intermediate |
| Prompt caching | Reusing the processed prefix of repeated prompts to cut cost and latency. | 🟡 Intermediate |
| Prompt optimization | Improving prompts against an evaluation set, automatically or by hand, and versioning them. | 🟡 Intermediate |

## 06. Vector databases and search: How retrieval actually works

| Topic | What it is | Level |
|---|---|---|
| What a vector database is | A store that keeps vectors with their text and metadata and finds the nearest ones fast. | 🟢 Beginner |
| Exact (flat) vs approximate search | Compare against every vector (exact, slow at scale) or use an index that is fast and nearly exact. | 🟡 Intermediate |
| HNSW | A layered graph index: search hops from coarse to fine layers toward the nearest neighbours. | 🟡 Intermediate |
| IVF and product quantization | Cluster vectors into buckets and compress them to search huge collections in less memory. | 🔴 Advanced |
| On-disk indexes (DiskANN) | Graph indexes designed to live on SSD so billions of vectors fit without huge RAM. | 🔴 Advanced |
| Keyword search: inverted index, TF-IDF, BM25 | Classic search that scores documents by matching words, word rarity and document length. | 🟡 Intermediate |
| Hybrid search and RRF | Run keyword and vector search together and merge the two ranked lists with Reciprocal Rank Fusion. | 🟡 Intermediate |
| Metadata and filtering | Store fields like source, date, version, and filter before or after the vector search. | 🟡 Intermediate |
| Security trimming | Filter results by the user's access groups so nobody sees documents they should not. | 🟡 Intermediate |
| Reranking | Re-score the top results with a stronger model (cross-encoder, semantic ranker) for precision. | 🟡 Intermediate |
| Dense, sparse and multi-vector | One vector per text, learned keyword weights (SPLADE), or one vector per token (ColBERT). | 🔴 Advanced |
| Text similarity toolkit | Cosine on embeddings for meaning, BM25 or Jaccard for exact words, cross-encoder for accuracy, LLM judge for nuance. | 🟡 Intermediate |
| Choosing a vector store | Where the data lives, hybrid and filter needs, scale, latency, managed or self-hosted, networking, cost. | 🟡 Intermediate |

## 07. Retrieval (RAG): Giving models your knowledge

| Topic | What it is | Level |
|---|---|---|
| RAG end to end | Ingest, extract, clean, chunk, embed, index; then retrieve, ground the prompt, answer with citations. | 🟢 Beginner |
| Ingestion and connectors | Getting data from source systems: drivers, pipelines, batch vs change-driven updates. | 🟡 Intermediate |
| Parsing, OCR and layout | Pulling text, tables and headings out of PDFs and scans; plain text loses table structure. | 🟡 Intermediate |
| Cleaning and deduplication | Remove headers, footers and boilerplate, drop duplicates by hash, remove personal data you don't need. | 🟡 Intermediate |
| Chunking strategies | Fixed size with overlap, recursive, structure-aware (headings, whole tables), semantic. | 🟢 Beginner |
| Choosing an embedding model | Quality, dimensions, cost, language; changing the model means re-embedding everything. | 🟡 Intermediate |
| What to store per chunk | Text, vector, source, page, title, date, version, access groups, status; never secrets. | 🟡 Intermediate |
| Query rewriting | Reformulate or expand the user's question (multi-query, HyDE) to find more of the right chunks. | 🟡 Intermediate |
| Grounded answers and citations | Instruct the model to answer only from the context, say when it doesn't know, and cite sources. | 🟢 Beginner |
| Keeping the index fresh | Incremental indexing, handling deletes, versioning documents. | 🟡 Intermediate |
| RAG failure modes | Missed retrieval, wrong chunk size, lost-in-the-middle, stale data, leaking restricted documents. | 🟡 Intermediate |
| GraphRAG | Build a knowledge graph from documents and retrieve over it for multi-hop questions. | 🔴 Advanced |
| Agentic RAG | An agent decides when, what and where to retrieve and loops until it has enough. | 🔴 Advanced |

## 08. Agents: LLMs that take actions

| Topic | What it is | Level |
|---|---|---|
| What an agent is | An LLM, instructions and tools running in a loop until the task is done or a limit is hit. | 🟢 Beginner |
| How tool calling works | Tool definitions go in, the model returns a structured call, your code runs it, the result goes back. The model never runs tools itself. | 🟢 Beginner |
| Workflow vs agent | A workflow follows code paths you define; an agent lets the LLM choose the next step. | 🟢 Beginner |
| Agent patterns | Single tool-using agent, router, planner and executor, orchestrator with sub-agents. | 🟡 Intermediate |
| ReAct | Reason, act (call a tool), observe the result, repeat. | 🟡 Intermediate |
| Reflection | The agent reviews its own output and tries again. | 🟡 Intermediate |
| Loop control and limits | Max steps, time and cost budgets, stop conditions, so agents can't run away. | 🟡 Intermediate |
| Human-in-the-loop | Approval before write or risky actions, and review of uncertain results. | 🟢 Beginner |
| Multi-agent systems | Several specialised agents coordinating; when it helps and when it just adds cost. | 🔴 Advanced |
| Computer use | Agents that operate a screen through screenshots, mouse and keyboard. | 🔴 Advanced |
| Sandboxed execution | Running agent-written code in an isolated environment. | 🟡 Intermediate |
| Testing and debugging agents | Trace every step, build task eval sets, replay failures. | 🟡 Intermediate |
| Framework or plain SDK | When a framework saves work and when calling the model SDK directly is simpler. | 🟡 Intermediate |

## 09. Context engineering and memory: What goes into the window, and when

| Topic | What it is | Level |
|---|---|---|
| Prompt vs context vs harness engineering | Wording the request, choosing what information the model sees, and building the runtime around it. | 🟢 Beginner |
| Context management | Deciding what enters the context window at each step and what stays out. | 🟡 Intermediate |
| Memory types | Short-term (the conversation), long-term (facts across sessions), episodic (past events), semantic (searchable knowledge). | 🟢 Beginner |
| Building long-term memory | Extract facts, store them, retrieve the relevant ones each turn, let users view and delete them. | 🟡 Intermediate |
| Conversations longer than the window | Summarise, trim, or retrieve only the relevant history. | 🟡 Intermediate |
| Compaction | Summarising history when context grows too long, keeping what matters. | 🟡 Intermediate |
| Agent skills | A packaged capability (instructions, scripts, resources) that an agent loads only when a task needs it. | 🟡 Intermediate |
| Skill vs agent | Build a skill for repeatable know-how; build a separate agent only for a different role, context or permissions. | 🟡 Intermediate |
| Subagents | Hand a subtask to a child agent with its own clean context and return only the result. | 🟡 Intermediate |
| Just-in-time retrieval | Fetch data at the moment it is needed instead of loading everything up front. | 🟡 Intermediate |
| Structured note-taking | The agent writes notes and to-do lists to files to keep state over long tasks. | 🟡 Intermediate |

## 10. Model Context Protocol (MCP): One standard to connect AI apps to tools and data

| Topic | What it is | Level |
|---|---|---|
| What MCP is and why | An open standard so one tool server works with many AI apps, instead of custom code per pair. | 🟢 Beginner |
| Host, client and server | The AI app is the host; it runs one client per connection; each server offers capabilities. | 🟢 Beginner |
| MCP vs REST | JSON-RPC messages in a session with capability negotiation and self-describing tools, vs HTTP verbs on fixed URLs. | 🟡 Intermediate |
| JSON-RPC 2.0 messages | Requests, responses and notifications as small JSON objects with a method and an id. | 🟡 Intermediate |
| Lifecycle and capability negotiation | The initialize handshake where client and server agree on versions and features. | 🟡 Intermediate |
| Transports | stdio for local servers, Streamable HTTP for remote ones. | 🟡 Intermediate |
| Server features | Tools (actions), resources (data to read) and prompts (reusable templates). | 🟢 Beginner |
| Client features | Sampling (server asks the client's model), roots (allowed folders), elicitation (ask the user). | 🟡 Intermediate |
| Notifications | Server-sent updates, for example when its tool list changes. | 🟡 Intermediate |
| Authorization (OAuth 2.1) | How remote servers check tokens; the token must be issued for that server. | 🔴 Advanced |
| MCP security risks | Tool poisoning, prompt injection through tool results, confused deputy, token passthrough. | 🔴 Advanced |
| Building an MCP server | Use an official SDK, clear tool names, descriptions and schemas, host it, test it. | 🟡 Intermediate |
| Scaling MCP | Sessions are stateful: plan session affinity and load-test many sessions at once. | 🔴 Advanced |
| Gateways and registries | Put MCP servers behind a gateway for auth and limits, and list them in a catalog. | 🟡 Intermediate |

## 11. Fine-tuning: Changing the weights

| Topic | What it is | Level |
|---|---|---|
| When to fine-tune | For consistent format, style, a narrow task or lower cost; not for adding fresh knowledge. | 🟡 Intermediate |
| Training data preparation | Collect, clean, format and split examples; quality beats quantity. | 🟡 Intermediate |
| SFT | Supervised fine-tuning on input and ideal-output pairs. | 🟡 Intermediate |
| LoRA and QLoRA | Train small add-on matrices instead of the whole model (on a compressed base for QLoRA). | 🟡 Intermediate |
| RLHF | Train a reward model from human preferences, then optimise the model against it. | 🔴 Advanced |
| DPO | Learn directly from pairs of preferred and rejected answers, no reward model. | 🔴 Advanced |
| GRPO | Reinforcement learning that compares a group of answers to each other, no value model. | 🔴 Advanced |
| RLVR | Reinforcement learning with rewards a program can check, like passing tests. | 🔴 Advanced |
| Distillation | Train a small student model on a large teacher model's outputs. | 🟡 Intermediate |
| Synthetic data | Training or test data generated by an LLM, then filtered for quality. | 🟡 Intermediate |

## 12. Inference optimization: Faster and cheaper serving

| Topic | What it is | Level |
|---|---|---|
| Quantization | Store weights in fewer bits (8, 4) to save memory and speed up serving. | 🟡 Intermediate |
| KV cache | Keep past attention keys and values so each new token doesn't recompute them. | 🟡 Intermediate |
| Continuous batching | Add and remove requests from the running batch at every step. | 🔴 Advanced |
| Speculative decoding | A small model drafts tokens and the big model checks them in parallel. | 🔴 Advanced |
| FlashAttention | An attention implementation that avoids slow GPU memory reads and writes. | 🔴 Advanced |
| PagedAttention | Manage the KV cache in pages, like operating-system memory. | 🔴 Advanced |
| Parallelism | Split a model or its work across GPUs: data, tensor, pipeline, expert. | 🔴 Advanced |
| Prefill and decode split | Run prompt processing and token generation on separate hardware. | 🔴 Advanced |

## 13. LLM integration and deployment: Calling models reliably in production

| Topic | What it is | Level |
|---|---|---|
| Calling an LLM API | Request, response, roles, tokens and usage fields; SDK vs raw HTTP. | 🟢 Beginner |
| Rate limits, retries and timeouts | Handle 429s and timeouts with exponential backoff, jitter, queues and fallbacks. | 🟢 Beginner |
| Streaming | Send tokens to the client as they are generated (server-sent events or WebSockets). | 🟢 Beginner |
| Validating output | Schema checks, guardrails and content filters before output is shown or used. | 🟢 Beginner |
| Token cost control | Count tokens, cache, use smaller models, set budgets per team. | 🟢 Beginner |
| Prompt cache vs semantic cache | Reuse a processed prompt prefix, or reuse a whole answer for a similar question. | 🟡 Intermediate |
| AI gateway | A proxy in front of models for keys, token limits per team, load balancing, caching and logging. | 🟡 Intermediate |
| Model routing and fallbacks | Choose a model per request and switch to another when one fails. | 🟡 Intermediate |
| Serving engines | Software that hosts open models efficiently (vLLM, SGLang, TGI, Ollama). | 🟡 Intermediate |
| Load balancing and autoscaling | Spread traffic across deployments and scale replicas with demand. | 🟡 Intermediate |
| Quotas and capacity | Tokens-per-minute quotas, regions, provisioned vs pay-as-you-go capacity. | 🟡 Intermediate |
| On-device models | Running small models on phones, laptops or edge hardware. | 🟡 Intermediate |

## 14. AI front ends: Good UX for AI features

| Topic | What it is | Level |
|---|---|---|
| Streaming UI | Show partial output, loading states and a cancel button. | 🟢 Beginner |
| Showing sources and uncertainty | Citations, confidence and 'why this result' so users can trust and check. | 🟢 Beginner |
| Collecting feedback | Thumbs up or down and comments, logged to improve prompts and models. | 🟢 Beginner |
| Chat state and history | Store sessions, manage context limits, resume multi-step flows. | 🟡 Intermediate |
| Securing the front end | No keys in the browser; sign users in and call models through a backend. | 🟢 Beginner |

## 15. Evaluation: Knowing whether it works

| Topic | What it is | Level |
|---|---|---|
| Why evaluate | LLM output varies; you need numbers to compare prompts, models and releases. | 🟢 Beginner |
| Golden datasets | A curated set of questions with expected answers for your own use case. | 🟢 Beginner |
| Benchmarks | Public test suites and their limits. | 🟢 Beginner |
| LLM-as-judge | An LLM grades answers against a rubric; check it against human ratings. | 🟡 Intermediate |
| Retrieval metrics | recall@k, precision@k, MRR, nDCG: did we find the right chunks? | 🟡 Intermediate |
| Answer metrics | Groundedness (faithfulness), relevance and completeness of the answer. | 🟡 Intermediate |
| Hallucination detection | Groundedness checks, citation checks, low logprobs, comparing several answers, human review. | 🟡 Intermediate |
| Trajectory evaluation | Grade an agent's whole sequence of steps and tool calls, not only the final answer. | 🔴 Advanced |
| Regression tests and eval gates | Run evals on every change and block releases that get worse. | 🟢 Beginner |
| Online A/B evaluation | Compare variants on live traffic with user and business metrics. | 🟡 Intermediate |

## 16. LLMOps: Operating AI systems

| Topic | What it is | Level |
|---|---|---|
| Observability | Log inputs, outputs, latency, errors and token usage for every call. | 🟢 Beginner |
| Tracing | Follow one request across chained calls and tools as spans (OpenTelemetry). | 🟡 Intermediate |
| Cost tracking | Measure token spend per user, feature and model; budgets and alerts. | 🟢 Beginner |
| Prompt versioning | Keep prompts in code or a registry with versions, reviews and rollbacks. | 🟢 Beginner |
| Versioning models, prompts and data together | Record which model, prompt and data produced each result, for reproducibility. | 🟡 Intermediate |
| CI/CD for AI services | Build, test, eval gate, deploy, roll back. | 🟡 Intermediate |
| Safe rollout | Canary, blue-green, shadow traffic and feature flags for new models or prompts. | 🟡 Intermediate |
| Production monitoring | Latency, errors, cost, drift and quality signals, with alerts. | 🟡 Intermediate |
| Feedback loops | Turn user feedback and failures into new test cases and fixes. | 🟡 Intermediate |
| Model registry | A catalog of model versions with owners, metadata and approval status. | 🟡 Intermediate |
| Continual learning | Updating models over time without forgetting what they knew. | 🔴 Advanced |

## 17. Safety, security and governance: Keeping AI systems safe and accountable

| Topic | What it is | Level |
|---|---|---|
| Guardrails | Input and output checks that enforce policy: topic, format, toxicity, groundedness. | 🟢 Beginner |
| Prompt injection: direct and indirect | Attacks typed by the user, or hidden in documents and tool results the model reads. | 🟡 Intermediate |
| Jailbreaks | Prompts crafted to get around a model's safety training. | 🟡 Intermediate |
| PII redaction | Detect and mask personal data before and after model calls. | 🟢 Beginner |
| Content moderation | Classify and filter harmful content. | 🟢 Beginner |
| Least-privilege tools | Give agents only the tools and scopes they need; approval for write actions. | 🟡 Intermediate |
| Red teaming | Attack your own system before release to find failures. | 🟡 Intermediate |
| Audit logs | Records of who asked what and which actions the system took. | 🟢 Beginner |
| Cataloguing AI assets | Register models, prompts and MCP servers with owners and approval status. | 🟡 Intermediate |
| Compliance | Data retention, data residency, GDPR, EU AI Act. | 🟡 Intermediate |
| Responsible AI principles | Fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability, and how to achieve each. | 🟢 Beginner |

## 18. Knowledge engineering: Turning information into context agents can use

| Topic | What it is | Level |
|---|---|---|
| RAG vs compiled knowledge | RAG re-finds facts on every question; a compiled knowledge base is written once, kept up to date, and builds on itself. | 🟢 Beginner |
| The LLM Wiki pattern | Raw sources, an LLM-maintained wiki of linked markdown pages, and a schema file; operations ingest, query and lint (Karpathy, 2026). | 🟢 Beginner |
| Open Knowledge Format (OKF) | Open spec that formalises the LLM Wiki: a folder of markdown files with YAML frontmatter, one concept per file, a required type field, optional index.md and log.md (Google Cloud, v0.1, 2026). | 🟡 Intermediate |
| Agent context files | AGENTS.md, CLAUDE.md and similar files that tell an agent the conventions and workflows of a project. | 🟢 Beginner |
| Knowledge graphs | Facts stored as entities and relationships (subject, relation, object) that can be traversed and queried. | 🟢 Beginner |
| Ontologies and taxonomies | The agreed vocabulary of a domain: types of things, their properties and how they relate. | 🟡 Intermediate |
| Entity and relation extraction | Using models to pull named things and their relationships out of text. | 🟡 Intermediate |
| Automatic ontology generation | LLMs propose classes, properties and hierarchy from documents; humans review scope and hierarchy, the weak points. | 🔴 Advanced |
| Code and project knowledge graphs | Map code, docs and media into a queryable graph (syntax trees for code, LLM extraction for the rest) so agents query instead of grepping. | 🟡 Intermediate |
| Agent memory layers | A service between app and LLM that extracts facts from conversations, consolidates them and retrieves them per user, session or agent. | 🟡 Intermediate |
| Graph memory | Memory stored as a graph so relationships between people, facts and events can be followed. | 🔴 Advanced |
| Knowledge linting and freshness | Regular checks for contradictions, stale claims, orphan pages and missing links. | 🟡 Intermediate |

## 19. Frontier: Emerging ideas, re-checked every quarter

| Topic | What it is | Level |
|---|---|---|
| Decision models (Jev) ⚠️ | Non-text models that output typed decisions with probabilities; related to JEPA world-model research. | 🔴 Advanced |
| Harness engineering | Designing the runtime around a model: tools, loop, context, permissions. | 🔴 Advanced |
| Loop engineering | Designing agent loops: stop conditions, retries, verification steps. | 🔴 Advanced |
| Recursive LMs | The model treats long input as an environment it inspects with code and calls itself on (arXiv 2512.24601). | 🔴 Advanced |
| Contrastive LMs ⚠️ | Language models using contrastive training objectives or decoding. | 🔴 Advanced |
| Verifier engineering | Building checkers (tests, graders, reward models) that score outputs for RL and selection. | 🔴 Advanced |
| WebMCP | Draft W3C community proposal letting web pages expose tools to in-browser agents; Chrome preview. | 🔴 Advanced |
| Forkable agent runs ⚠️ | Snapshotting agent state so runs can be branched, replayed or explored in parallel. | 🔴 Advanced |

## Key papers

| Year | Paper | arXiv | Module | Level |
|---|---|---|---|---|
| 2013 | Efficient Estimation of Word Representations in Vector Space (word2vec) | [1301.3781](https://arxiv.org/abs/1301.3781) | 01-foundations | 🟢 Beginner |
| 2015 | Neural Machine Translation of Rare Words with Subword Units (BPE) | [1508.07909](https://arxiv.org/abs/1508.07909) | 01-foundations | 🟡 Intermediate |
| 2016 | Efficient and robust ANN search using HNSW graphs | [1603.09320](https://arxiv.org/abs/1603.09320) | 06-vector-search | 🟡 Intermediate |
| 2017 | Attention Is All You Need | [1706.03762](https://arxiv.org/abs/1706.03762) | 01-foundations | 🟢 Beginner |
| 2017 | Outrageously Large Neural Networks (Mixture of Experts) | [1701.06538](https://arxiv.org/abs/1701.06538) | 01-foundations | 🔴 Advanced |
| 2018 | BERT | [1810.04805](https://arxiv.org/abs/1810.04805) | 01-foundations | 🟡 Intermediate |
| 2019 | Sentence-BERT | [1908.10084](https://arxiv.org/abs/1908.10084) | 06-vector-search | 🟡 Intermediate |
| 2019 | The Curious Case of Neural Text Degeneration (top_p) | [1904.09751](https://arxiv.org/abs/1904.09751) | 03-generation-parameters | 🟡 Intermediate |
| 2020 | Scaling Laws for Neural Language Models | [2001.08361](https://arxiv.org/abs/2001.08361) | 01-foundations | 🟡 Intermediate |
| 2020 | Language Models are Few-Shot Learners (GPT-3) | [2005.14165](https://arxiv.org/abs/2005.14165) | 02-model-behavior | 🟢 Beginner |
| 2020 | Retrieval-Augmented Generation for Knowledge-Intensive NLP | [2005.11401](https://arxiv.org/abs/2005.11401) | 07-rag | 🟢 Beginner |
| 2020 | Dense Passage Retrieval | [2004.04906](https://arxiv.org/abs/2004.04906) | 06-vector-search | 🟡 Intermediate |
| 2020 | ColBERT | [2004.12832](https://arxiv.org/abs/2004.12832) | 06-vector-search | 🔴 Advanced |
| 2021 | RoFormer (RoPE) | [2104.09864](https://arxiv.org/abs/2104.09864) | 01-foundations | 🔴 Advanced |
| 2021 | LoRA | [2106.09685](https://arxiv.org/abs/2106.09685) | 11-fine-tuning | 🟡 Intermediate |
| 2022 | Chain-of-Thought Prompting | [2201.11903](https://arxiv.org/abs/2201.11903) | 05-prompt-engineering | 🟢 Beginner |
| 2022 | Self-Consistency | [2203.11171](https://arxiv.org/abs/2203.11171) | 05-prompt-engineering | 🟡 Intermediate |
| 2022 | Training Compute-Optimal LLMs (Chinchilla) | [2203.15556](https://arxiv.org/abs/2203.15556) | 01-foundations | 🟡 Intermediate |
| 2022 | Training LMs to Follow Instructions (InstructGPT) | [2203.02155](https://arxiv.org/abs/2203.02155) | 02-model-behavior | 🟡 Intermediate |
| 2022 | FlashAttention | [2205.14135](https://arxiv.org/abs/2205.14135) | 12-inference-optimization | 🔴 Advanced |
| 2022 | ReAct: Synergizing Reasoning and Acting | [2210.03629](https://arxiv.org/abs/2210.03629) | 08-agents | 🟢 Beginner |
| 2022 | Fast Inference via Speculative Decoding | [2211.17192](https://arxiv.org/abs/2211.17192) | 12-inference-optimization | 🔴 Advanced |
| 2022 | Constitutional AI | [2212.08073](https://arxiv.org/abs/2212.08073) | 17-safety-governance | 🟡 Intermediate |
| 2023 | Toolformer | [2302.04761](https://arxiv.org/abs/2302.04761) | 08-agents | 🟡 Intermediate |
| 2023 | Reflexion | [2303.11366](https://arxiv.org/abs/2303.11366) | 08-agents | 🟡 Intermediate |
| 2023 | Generative Agents (memory) | [2304.03442](https://arxiv.org/abs/2304.03442) | 09-context-memory | 🟡 Intermediate |
| 2023 | QLoRA | [2305.14314](https://arxiv.org/abs/2305.14314) | 11-fine-tuning | 🟡 Intermediate |
| 2023 | Direct Preference Optimization | [2305.18290](https://arxiv.org/abs/2305.18290) | 11-fine-tuning | 🔴 Advanced |
| 2023 | Tree of Thoughts | [2305.10601](https://arxiv.org/abs/2305.10601) | 05-prompt-engineering | 🟡 Intermediate |
| 2023 | Judging LLM-as-a-Judge | [2306.05685](https://arxiv.org/abs/2306.05685) | 15-evaluation | 🟡 Intermediate |
| 2023 | Lost in the Middle | [2307.03172](https://arxiv.org/abs/2307.03172) | 07-rag | 🟡 Intermediate |
| 2023 | Efficient Memory Management with PagedAttention (vLLM) | [2309.06180](https://arxiv.org/abs/2309.06180) | 12-inference-optimization | 🔴 Advanced |
| 2023 | RAGAS | [2309.15217](https://arxiv.org/abs/2309.15217) | 15-evaluation | 🟡 Intermediate |
| 2023 | Self-RAG | [2310.11511](https://arxiv.org/abs/2310.11511) | 07-rag | 🔴 Advanced |
| 2024 | Mixtral of Experts | [2401.04088](https://arxiv.org/abs/2401.04088) | 01-foundations | 🔴 Advanced |
| 2024 | DeepSeekMath (GRPO) | [2402.03300](https://arxiv.org/abs/2402.03300) | 11-fine-tuning | 🔴 Advanced |
| 2024 | From Local to Global: GraphRAG | [2404.16130](https://arxiv.org/abs/2404.16130) | 07-rag | 🔴 Advanced |
| 2025 | DeepSeek-R1 | [2501.12948](https://arxiv.org/abs/2501.12948) | 02-model-behavior | 🔴 Advanced |
| 2025 | Recursive Language Models | [2512.24601](https://arxiv.org/abs/2512.24601) | 19-frontier | 🔴 Advanced |
| 2025 | Mem0: Production-Ready AI Agents with Scalable Long-Term Memory | [2504.19413](https://arxiv.org/abs/2504.19413) | 18-knowledge-engineering | 🟡 Intermediate |

## Practice scenarios

- Temperature near 0 vs near 1 (03-generation-parameters)
- Detecting and reducing hallucination (15-evaluation)
- Optimising a prompt (05-prompt-engineering)
- Are two texts similar? (06-vector-search)
- How tool calling works (08-agents)
- Design a RAG ingestion and query pipeline (07-rag)
- How is MCP different from REST? (10-mcp)
- Stop an agent from looping or overspending (08-agents)
- Long-term memory for an assistant (09-context-memory)
- Roll out a new model version safely (16-llmops)
- Handle 429s, timeouts and retries (13-integration-deployment)
- Choose a vector store (06-vector-search)
- Build a knowledge base agents can read (18-knowledge-engineering)

## Radar (dated posts on named tools and ideas)

| When | Item | What | Concept module |
|---|---|---|---|
| 2026-04 | [LLM Wiki (Karpathy)](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | Pattern: LLM maintains an interlinked markdown wiki from raw sources. | 18-knowledge-engineering |
| 2026-06 | [Open Knowledge Format v0.1](https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing) | Google Cloud spec formalising the LLM Wiki as portable markdown bundles. | 18-knowledge-engineering |
| 2026 | [Graphify](https://github.com/Graphify-Labs/graphify) | Turns a project (code, docs, media) into a queryable knowledge graph for coding agents. | 18-knowledge-engineering |
| 2025 | [Mem0](https://arxiv.org/abs/2504.19413) | Open-source memory layer for agents; user, session and agent scopes. | 18-knowledge-engineering |
| 2026 | [qmd](https://github.com/tobi/qmd) | Local markdown search (BM25 + vector) with an MCP server; suggested in the LLM Wiki gist. | 06-vector-search |
| 2025-12 | [Recursive Language Models](https://arxiv.org/abs/2512.24601) | Model inspects long input with code and calls itself on parts. | 19-frontier |
| 2026 | [WebMCP](https://webmachinelearning.github.io/webmcp) | Draft W3C CG proposal: web pages expose tools to in-browser agents. | 19-frontier |

## Later

### In practice (layer 2)
- Providers: OpenAI, Anthropic, Microsoft Foundry (Azure), AWS Bedrock, Google Vertex AI, Databricks
- Feature comparisons: fine-tuning methods, generation parameters, tool calling, caching
- Frameworks: LangChain and LangGraph, LlamaIndex, CrewAI, Microsoft Agent Framework, OpenAI Agents SDK, Claude Agent SDK
- Vector store products: Azure AI Search, Cosmos DB, pgvector, Pinecone, Qdrant, Weaviate, Milvus, Elasticsearch, FAISS
- Observability: MLflow, Arize Phoenix, W&B Weave, LangSmith, Langfuse, OpenTelemetry
- Reference architectures: RAG on Azure, agents with MCP, AI gateway

### New tracks (layer 3)
- Data Engineering
- Machine Learning and MLOps
- Cloud implementation guides: Azure, AWS, Databricks
