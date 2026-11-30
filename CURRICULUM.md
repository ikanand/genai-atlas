# GenAI Curriculum — 13 Modules, 104 Topics

Source structure: "AI Engineering Master Tree for 2026" (DailyDoseofDS).
Each line = topic page + one-line working definition (to be expanded & cited on the page).
Level: 🟢 Beginner · 🟡 Intermediate · 🔴 Advanced

---

## 1. Foundations — *what an LLM is made of*
Prereqs: basic Python, vectors/matrices.

| Topic | Definition | Lvl |
|---|---|---|
| Tokens | Sub-word units (e.g., BPE) that text is split into; the unit of model input, output, and pricing. | 🟢 |
| Embeddings | Dense vectors representing tokens/text so that similar meanings are close in space. | 🟢 |
| Transformer | Neural architecture of stacked attention + feed-forward layers; the basis of modern LLMs. | 🟡 |
| Attention | Mechanism letting each token weigh every other token (Q·K → weights over V). | 🟡 |
| Positional encoding | Injects token order into the model (sinusoidal, learned, RoPE, ALiBi). | 🟡 |
| Context window | Maximum tokens a model can process in one call (prompt + output). | 🟢 |
| Mixture of experts | Architecture routing each token to a few "expert" sub-networks; more params, same compute. | 🔴 |
| Scaling laws | Empirical rules relating loss to model size, data, and compute (Kaplan, Chinchilla). | 🟡 |

## 2. Model behavior — *how models learn and generate*

| Topic | Definition | Lvl |
|---|---|---|
| Pretraining | Self-supervised next-token prediction on massive text corpora. | 🟢 |
| Post-training | Instruction tuning + preference/RL tuning that turns a base model into an assistant. | 🟡 |
| Sampling | How the next token is chosen from probabilities (greedy, top-k, top-p, min-p). | 🟢 |
| Temperature | Scales logits to control randomness: low = focused, high = diverse. | 🟢 |
| Reasoning models | Models trained to produce long internal reasoning before answering. | 🟡 |
| Test-time compute | Spending more compute at inference (thinking, multiple samples, search) to improve answers. | 🟡 |
| Multimodality | Handling images, audio, video alongside text in one model. | 🟡 |
| Hallucinations | Fluent but false or unsupported outputs; causes and mitigations. | 🟢 |

## 3. Prompt engineering — *steering the model with input*

| Topic | Definition | Lvl |
|---|---|---|
| System prompt | Top-level instructions setting role, rules, and format for a conversation. | 🟢 |
| Few-shot | Including worked examples in the prompt to demonstrate the task. | 🟢 |
| Chain-of-thought | Prompting the model to reason step by step before answering. | 🟢 |
| Structured outputs | Forcing outputs to match a schema (JSON Schema, constrained decoding). | 🟡 |
| Self-consistency | Sample several reasoning paths, pick the majority answer. | 🟡 |
| Meta-prompting | Using an LLM to write or improve prompts. | 🟡 |
| Prompt caching | Reusing computed prefix state for repeated prompt prefixes to cut cost/latency. | 🟡 |
| Prompt optimization | Systematic/automatic prompt search against an eval set (e.g., DSPy). | 🔴 |

## 4. Retrieval (RAG) — *giving models external knowledge*

| Topic | Definition | Lvl |
|---|---|---|
| Document parsing | Extracting clean text/tables/structure from PDFs, HTML, docs. | 🟢 |
| Chunking | Splitting documents into retrievable pieces (fixed, recursive, semantic). | 🟢 |
| Vector database | Store + index for embeddings enabling fast similarity search (ANN, HNSW). | 🟢 |
| Hybrid search | Combining keyword (BM25) and vector search, fused via e.g. RRF. | 🟡 |
| Query rewriting | Reformulating/expanding user queries (HyDE, multi-query) for better recall. | 🟡 |
| Reranking | Re-scoring retrieved candidates with a stronger model (cross-encoder). | 🟡 |
| GraphRAG | Retrieval over a knowledge graph built from documents, for multi-hop questions. | 🔴 |
| Agentic RAG | An agent decides when/what/where to retrieve, iterating until it has enough. | 🔴 |

## 5. Agents — *LLMs that take actions*

| Topic | Definition | Lvl |
|---|---|---|
| Function calling | Model emits structured calls to developer-defined tools. | 🟢 |
| ReAct | Loop of Reason → Act (tool) → Observe until done. | 🟡 |
| Planning | Decomposing a goal into steps before/while executing. | 🟡 |
| Reflection | Agent critiques its own output and retries. | 🟡 |
| Multi-agent | Several specialized agents coordinating (orchestrator-worker, debate). | 🔴 |
| Computer use | Agents operating GUIs via screenshots, mouse, and keyboard. | 🔴 |
| Human-in-the-loop | Approval/feedback checkpoints for risky or uncertain actions. | 🟢 |
| Sandboxed execution | Running agent-generated code/actions in isolated environments. | 🟡 |

## 6. Context engineering — *what goes into the window, when*

| Topic | Definition | Lvl |
|---|---|---|
| Context management | Deciding what information enters the context window at each step. | 🟡 |
| Compaction | Summarizing/pruning history when context grows too long. | 🟡 |
| Memory | Persisting info across turns/sessions (short-term, long-term, episodic). | 🟡 |
| MCP | Model Context Protocol: open standard to connect models to tools and data. | 🟢 |
| Agent skills | Packaged instructions + scripts an agent loads on demand. | 🟡 |
| Subagents | Delegating subtasks to child agents with clean, isolated context. | 🟡 |
| Just-in-time retrieval | Fetching data at the moment it's needed instead of preloading. | 🟡 |
| Structured note-taking | Agent writes notes/to-dos to external files to persist state. | 🟡 |

## 7. Fine-tuning — *changing the weights*

| Topic | Definition | Lvl |
|---|---|---|
| SFT | Supervised fine-tuning on input→output example pairs. | 🟡 |
| LoRA / QLoRA | Training small low-rank adapter matrices (on a quantized base for QLoRA). | 🟡 |
| RLHF | Reward model from human preferences + RL (PPO) to align the model. | 🔴 |
| DPO | Direct Preference Optimization: learn from preference pairs without a reward model. | 🔴 |
| GRPO | Group Relative Policy Optimization: RL using group-relative rewards, no value model. | 🔴 |
| RLVR | RL with Verifiable Rewards (unit tests, math checkers) as the signal. | 🔴 |
| Distillation | Training a smaller "student" model on a larger "teacher"'s outputs. | 🟡 |
| Synthetic data | LLM-generated training/eval data, with filtering for quality. | 🟡 |

## 8. Inference optimization — *faster and cheaper serving*

| Topic | Definition | Lvl |
|---|---|---|
| Quantization | Lower-precision weights/activations (INT8, INT4, FP8) to save memory/compute. | 🟡 |
| KV cache | Storing past keys/values so each new token doesn't recompute attention. | 🟡 |
| Continuous batching | Adding/removing requests from a batch at every decode step. | 🔴 |
| Speculative decoding | Small draft model proposes tokens; big model verifies in parallel. | 🔴 |
| FlashAttention | IO-aware exact attention kernel minimizing GPU memory reads/writes. | 🔴 |
| PagedAttention | KV cache managed in pages (like OS virtual memory); used by vLLM. | 🔴 |
| Parallelism | Splitting models/work across GPUs (data, tensor, pipeline, expert). | 🔴 |
| Prefill / decode split | Running prompt processing and token generation on separate resources. | 🔴 |

## 9. Deployment — *running LLM apps in production*

| Topic | Definition | Lvl |
|---|---|---|
| Serving engines | Inference servers (vLLM, SGLang, TGI, TensorRT-LLM, Ollama). | 🟡 |
| Model routing | Sending each request to the cheapest model that can handle it. | 🟡 |
| Semantic caching | Returning cached answers for semantically similar queries. | 🟡 |
| Streaming | Sending tokens to the client as they're generated (SSE). | 🟢 |
| Load balancer | Distributing requests across replicas/providers. | 🟢 |
| Autoscaling | Scaling GPU replicas up/down with demand. | 🟡 |
| Fallbacks | Retrying with alternate models/providers on failure. | 🟢 |
| On-device | Running models locally on phones/laptops/edge. | 🟡 |

## 10. Evaluation — *knowing if it works*

| Topic | Definition | Lvl |
|---|---|---|
| Benchmarks | Standard test suites (MMLU, GPQA, SWE-bench…) and their limits. | 🟢 |
| LLM-as-judge | Using an LLM with a rubric to grade outputs. | 🟡 |
| Golden datasets | Curated input/expected-output sets for your own use case. | 🟢 |
| RAG metrics | Retrieval (recall@k, MRR) + generation (faithfulness, relevance) metrics. | 🟡 |
| Hallucination detection | Methods to flag unsupported claims (grounding checks, NLI, self-check). | 🟡 |
| Trajectory evaluation | Grading an agent's full sequence of steps/tool calls, not just the final answer. | 🔴 |
| Regression tests | Re-running evals on every prompt/model change to catch breakage. | 🟢 |
| Online A/B evals | Comparing variants on live traffic with user metrics. | 🟡 |

## 11. LLMOps — *operating LLM systems*

| Topic | Definition | Lvl |
|---|---|---|
| Observability | Logging inputs, outputs, latency, errors of LLM calls. | 🟢 |
| Tracing | Following one request across chained calls/tools (OpenTelemetry-style spans). | 🟡 |
| Cost tracking | Measuring token spend per user/feature/model. | 🟢 |
| Prompt versioning | Managing prompts like code: versions, diffs, rollbacks. | 🟢 |
| Feedback loops | Capturing user feedback to improve prompts, data, and models. | 🟡 |
| Drift monitoring | Detecting changes in input distribution or output quality over time. | 🟡 |
| Model registry | Catalog of model versions, metadata, and approvals. | 🟡 |
| Continual learning | Updating models/systems over time without forgetting. | 🔴 |

## 12. Safety & security

| Topic | Definition | Lvl |
|---|---|---|
| Guardrails | Input/output checks enforcing policy (topic, format, toxicity). | 🟢 |
| Prompt injection | Malicious instructions hidden in input or retrieved content hijacking the model. | 🟡 |
| Jailbreaks | Prompts crafted to bypass a model's safety training. | 🟡 |
| PII redaction | Detecting and masking personal data before/after model calls. | 🟢 |
| Red teaming | Adversarially probing a system to find failures before attackers do. | 🟡 |
| Content moderation | Classifying and filtering harmful content. | 🟢 |
| Tool permissions | Least-privilege scopes and approvals for agent tools. | 🟡 |
| Audit logs | Tamper-evident records of agent/model actions for accountability. | 🟢 |

## 13. Frontier — *emerging (re-verify quarterly)*

| Topic | Definition | Lvl | Status |
|---|---|---|---|
| Decision models (Jev) | Non-text models that output typed decisions with probabilities; related to JEPA/world-model research. | 🔴 | ⚠️ Thin sources — verify before writing |
| Harness engineering | Designing the runtime around a model: tools, loop, context, permissions. | 🔴 | |
| Loop engineering | Designing agent loops: stopping conditions, retries, verification steps. | 🔴 | |
| Recursive LMs | Model treats long input as an environment it inspects with code and recursively calls itself on (Zhang, Kraska, Khattab — arXiv 2512.24601). | 🔴 | ✅ Verified |
| Contrastive LMs | Language models using contrastive objectives/decoding. | 🔴 | ⚠️ Define from source tree author |
| Verifier engineering | Building checkers (tests, graders, PRMs) that score model outputs for RL and test-time selection. | 🔴 | |
| WebMCP | Draft W3C CG proposal letting web pages expose tools to in-browser agents (`registerTool`); Chrome preview. | 🔴 | ✅ Verified (draft, API name in flux) |
| Forkable agent runs | Snapshotting agent state so runs can be branched, replayed, or explored in parallel. | 🔴 | ⚠️ Verify |

---

## Learning paths (cross-module)

1. **Beginner — "Understand LLMs"**: M1 → M2 → M3 (🟢 topics)
2. **Builder — "Ship an LLM app"**: M3 → M4 → M5 → M6 → M10 basics
3. **Production — "Run it reliably"**: M8 → M9 → M10 → M11 → M12
4. **Researcher — "Train & push limits"**: M7 → M8 → M13

## Capstone projects (one per path)

1. Build a tokenizer + mini-GPT notebook (M1–M2).
2. RAG chatbot over your own docs with evals (M3, M4, M10).
3. Tool-using agent with MCP, memory, and guardrails (M5, M6, M12).
4. LoRA fine-tune + serve with vLLM + observability (M7, M8, M9, M11).
