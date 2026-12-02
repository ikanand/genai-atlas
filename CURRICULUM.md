# GenAI Curriculum (generated from data/curriculum.json, do not edit by hand)

9 parts · 26 chapters · 263 lessons · 975 sub-topics · 40 key papers. Levels: 🟢 Beginner · 🟡 Intermediate · 🔴 Advanced. ⚠️ = verify sources before writing.

Hierarchy: **Part → Chapter → Lesson** (a lesson is one topic; its sub-topics are the steps inside it).

# Part 1. Use LLMs: Learn what an LLM is, call it well, and steer it

## 00. Welcome: What generative AI is and how to use this course

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **What is generative AI?** | The difference between AI, machine learning and generative AI, with everyday examples. | · AI, machine learning and deep learning<br>· What 'generative' means<br>· Things generative AI does well<br>· Where you already use it | 🟢 Beginner |
| **How this course works** | Levels, lessons, steps and where to start. | · Beginner, Intermediate, Advanced<br>· How a lesson is built<br>· Suggested paths<br>· Course map | 🟢 Beginner |

## 01. LLM basics: What an LLM is and what it can and can't do

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **What an LLM is** | A model trained on huge amounts of text to predict the next token: you give it text, it writes text back. | · Text in, text out<br>· Trained on a snapshot of text<br>· Base models vs chat models<br>· What it can and can't do | 🟢 Beginner |
| **How an LLM generates text** | It predicts a probability for every possible next token, picks one, appends it and repeats. | · Next-token prediction<br>· Probabilities over the vocabulary<br>· One token at a time<br>· When it stops | 🟢 Beginner |
| **Token** | A small chunk of text, often part of a word, that the model reads and writes; usage and cost are counted in tokens. | · Words vs tokens<br>· Why tokens are counted and billed<br>· Tokens per language<br>· Input vs output tokens | 🟢 Beginner |
| **Context window** | The most tokens a model can handle in one call, prompt and answer together. | · Prompt + answer share the window<br>· Window sizes<br>· Lost in the middle<br>· Cost of long context | 🟢 Beginner |
| **Knowledge cutoff** | The date the training data ends; the model does not know later facts unless you give them. | · What the model knows<br>· Stale facts<br>· Fixing with RAG or tools | 🟢 Beginner |
| **Hallucination** | A fluent answer that is false or not supported by the sources; why it happens, how to detect and reduce it. | · Why it happens<br>· Types: made-up facts, wrong citations<br>· Detecting it<br>· Reducing it | 🟢 Beginner |
| **Pretraining** | Learning to predict the next token on a huge amount of text; gives knowledge but not manners. | · Training data<br>· Next-token objective<br>· Base models<br>· Cost and compute | 🟢 Beginner |
| **Post-training** | Instruction tuning and preference tuning that turn a base model into a helpful assistant. | · Instruction tuning<br>· Preference tuning (RLHF, DPO)<br>· Safety training<br>· Base vs chat model | 🟡 Intermediate |
| **Reasoning models** | Models trained to think step by step internally before they answer. | · Thinking before answering<br>· Thinking tokens and cost<br>· When to use them | 🟡 Intermediate |
| **Test-time compute** | Spending more compute when answering (longer thinking, several tries) to get better results. | · Longer thinking<br>· Multiple samples<br>· Search and verification | 🟡 Intermediate |
| **Multimodality** | One model that takes or produces images, audio or video as well as text. | · Images in, text out<br>· Audio and speech<br>· Generating images<br>· Documents and screenshots | 🟡 Intermediate |

## 02. Web and API basics: The web plumbing every AI app sits on (skip if you already know HTTP)

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **REST APIs** | Resources, URLs and verbs: how programs talk to each other over HTTP. | · Resources and URLs<br>· GET, POST, PUT, DELETE<br>· JSON bodies<br>· Stateless requests | 🟢 Beginner |
| **HTTP and status codes** | What a request and a response contain, and what 200, 400, 401, 404, 429 and 500 mean. | · Request and response anatomy<br>· Headers<br>· Status code families<br>· Retryable vs not retryable | 🟢 Beginner |
| **Input validation with schemas (Pydantic)** | Check that incoming data has the right shape and types before using it. | · Why validate at the edge<br>· Schemas and types<br>· Validation errors<br>· Same idea for LLM output | 🟢 Beginner |
| **Authentication with JWT** | A signed token that proves who you are on each request. | · Session vs token<br>· Header, payload, signature<br>· Expiry and refresh<br>· Where to store tokens safely | 🟡 Intermediate |
| **OAuth 2.0** | Letting an app act for a user without sharing the password. | · Roles: user, app, authorization server<br>· Authorization code flow<br>· Scopes<br>· Access and refresh tokens | 🟡 Intermediate |

## 03. Calling an LLM: The API: what you send, what you get back

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **OpenAI-compatible APIs** | A common request and response format for chat models, offered by many providers and local servers. | · Chat Completions and Responses APIs<br>· Base URL and model name<br>· Same code, different providers<br>· Local servers (Ollama, vLLM) | 🟢 Beginner |
| **Endpoint, keys and authentication** | Where you send requests and how you prove who you are. | · Base URL<br>· API key in a header<br>· Keep keys on the server<br>· Cloud identities instead of keys | 🟢 Beginner |
| **Request anatomy** | What you send: the model name, a list of messages with roles, and settings. | · model<br>· messages: system, user, assistant<br>· Settings (parameters)<br>· Tools (covered in Agents) | 🟢 Beginner |
| **Response anatomy** | What you get back: the generated message, why it stopped, and how many tokens were used. | · choices and message<br>· finish_reason<br>· usage: input and output tokens<br>· IDs and metadata | 🟢 Beginner |
| **Stateless calls and conversation history** | The model remembers nothing between calls; your app resends the conversation every time. | · Each call stands alone<br>· Resending messages<br>· Cost grows with history<br>· Trimming long chats | 🟢 Beginner |
| **Streaming** | Send tokens to the client as they are generated (server-sent events or WebSockets). | · Server-sent events<br>· WebSockets<br>· Partial output<br>· Cancelling | 🟢 Beginner |
| **Rate limits, retries and timeouts** | Handle 429s and timeouts with exponential backoff, jitter, queues and fallbacks. | · 429 errors<br>· Exponential backoff with jitter<br>· Timeouts<br>· Queues<br>· Fallbacks | 🟢 Beginner |
| **Token cost control** | Count tokens, cache, use smaller models, set budgets per team. | · Counting tokens<br>· Budgets per team<br>· Caching<br>· Smaller models<br>· Token pricing per million tokens<br>· Token budgets per request | 🟢 Beginner |
| **Validating output** | Schema checks, guardrails and content filters before output is shown or used. | · Schema validation<br>· Content filters<br>· Retry on invalid | 🟢 Beginner |

## 04. Inputs that shape the output: How messages and settings change what the model writes

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **How inputs shape the output** | Instructions, examples, conversation history and settings together decide what the model writes. | · Instructions<br>· Examples<br>· Conversation history<br>· Settings like temperature | 🟢 Beginner |
| **Temperature** | Scales randomness when picking the next token: near 0 is consistent, near 1 is varied. | · What it does to probabilities<br>· Near 0 vs near 1<br>· Not fully deterministic at 0 | 🟢 Beginner |
| **top_p (nucleus sampling)** | Only sample from the smallest set of tokens whose probabilities add up to p. | · Probability mass cut-off<br>· top_p vs temperature<br>· Typical values | 🟢 Beginner |
| **top_k** | Only sample from the k most likely tokens; not offered by every provider. | · Keep the k most likely<br>· Provider support<br>· top_k vs top_p | 🟢 Beginner |
| **Max tokens and stop sequences** | Limit how long the answer can be, and strings that end it early. | · Limiting length<br>· Truncated answers<br>· Stop strings | 🟢 Beginner |
| **Frequency and presence penalty** | Lower the chance of repeating tokens already used, by count or at all. | · Reducing repetition<br>· Count-based vs yes/no<br>· Side effects | 🟡 Intermediate |
| **Seed and determinism** | A seed makes sampling repeatable; output is still not fully deterministic, even at temperature 0. | · Repeatable sampling<br>· Why outputs still vary<br>· Testing with seeds | 🟡 Intermediate |
| **logprobs** | Returns the probability of each output token; measures confidence, it is not a randomness setting. | · Token probabilities<br>· Confidence scores<br>· Classification with logprobs<br>· Flagging uncertain answers | 🟡 Intermediate |
| **Reasoning effort** | On many reasoning models, a single effort setting replaces temperature and similar knobs. | · Effort levels<br>· Which settings reasoning models ignore<br>· Cost vs quality | 🟡 Intermediate |
| **Choosing settings by task** | Low temperature for extraction, classification, code, tool calls and RAG; higher for brainstorming. | · Extraction and classification<br>· Code and tool calls<br>· RAG answers<br>· Brainstorming and creative text | 🟢 Beginner |

## 05. Prompt engineering: Steering the model with input

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **System prompt** | Top-level instructions that set the role, rules and output format. | · Role<br>· Rules<br>· Output format<br>· Order and placement | 🟢 Beginner |
| **Few-shot examples** | Worked examples in the prompt that show what good output looks like. | · Choosing examples<br>· How many<br>· Format consistency | 🟢 Beginner |
| **Chain-of-thought** | Asking the model to reason step by step before the final answer. | · Step-by-step reasoning<br>· When it helps<br>· Reasoning models do it built in | 🟢 Beginner |
| **Structured outputs** | Forcing the answer to match a JSON schema so code can rely on it. | · JSON mode vs JSON schema<br>· Constrained decoding<br>· Validation and retries | 🟢 Beginner |
| **Prompt structure** | Role, rules, context before the question, task split into steps, clear output format. | · Context before question<br>· Delimiters and sections<br>· Splitting a big task into steps | 🟢 Beginner |
| **Self-consistency** | Generate several reasoning paths and take the majority answer. | · Sample many, vote<br>· Cost trade-off | 🟡 Intermediate |
| **Meta-prompting** | Using an LLM to write or improve prompts. | · LLM writes prompts<br>· LLM critiques prompts | 🟡 Intermediate |
| **Prompt caching** | Reusing the processed prefix of repeated prompts to cut cost and latency. | · Cacheable prefix<br>· Cache hits and pricing<br>· Prompt layout for caching | 🟡 Intermediate |
| **Prompt optimization** | Improving prompts against an evaluation set, automatically or by hand, and versioning them. | · Eval set first<br>· Manual iteration<br>· Automatic optimisers (DSPy)<br>· Versioning prompts | 🟡 Intermediate |

## 06. Model selection: Picking the right model for the job

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Model choice criteria** | Quality on your own test set, cost per token, latency, context window, modalities, region. | · Quality on your test set<br>· Cost per token<br>· Latency<br>· Context window and modalities<br>· Region and compliance | 🟢 Beginner |
| **Open vs closed weights** | Self-host and customise an open model, or call a managed closed model; what you gain and give up. | · Self-hosting<br>· Managed APIs<br>· Licences<br>· Customisation | 🟢 Beginner |
| **Benchmarks vs your own test set** | Public scores show general ability; only your own examples show fit for your task. | · What benchmarks measure<br>· Contamination<br>· Building your own test set | 🟡 Intermediate |
| **Small vs large routing** | Send easy requests to a small cheap model and hard ones to a large one. | · Classifying difficulty<br>· Cascades<br>· Cost savings | 🟡 Intermediate |
| **Prompt, RAG or fine-tune?** | Decision guide: prompt first, RAG for knowledge, fine-tune for behaviour, format or cost. | · Decision tree<br>· Combining them<br>· Cost and effort | 🟡 Intermediate |

# Part 2. Build with LLMs: Agents, tools and MCP

## 07. Agents: LLMs that take actions

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **What an agent is** | An LLM, instructions and tools running in a loop until the task is done or a limit is hit. | · LLM + instructions + tools<br>· The loop<br>· Stop conditions<br>· Agent vs chatbot vs RAG | 🟢 Beginner |
| **The agent loop** | Think, act with a tool, observe the result, repeat until done. | · Observe, decide, act<br>· Stop condition<br>· One full loop on an example<br>· Why loops fail | 🟢 Beginner |
| **How tool calling works** | Tool definitions go in, the model returns a structured call, your code runs it, the result goes back. The model never runs tools itself. | · Tool definitions (name, description, schema)<br>· Model returns a call<br>· App runs the tool<br>· Result goes back<br>· Parallel calls | 🟢 Beginner |
| **Workflow vs agent** | A workflow follows code paths you define; an agent lets the LLM choose the next step. | · Code-defined paths<br>· LLM-chosen steps<br>· When to use each | 🟢 Beginner |
| **Agent patterns** | Single tool-using agent, router, planner and executor, orchestrator with sub-agents. | · Single tool-using agent<br>· Router<br>· Planner and executor<br>· Orchestrator with sub-agents<br>· Evaluator-optimizer | 🟡 Intermediate |
| **Planning** | Having the model write a step list before acting. | · Plan then execute<br>· Replanning<br>· Plans as data<br>· Risks: over-planning | 🟡 Intermediate |
| **Orchestrator-worker and handoffs** | One agent splits work and hands parts to others. | · Orchestrator-worker<br>· Handoff between agents<br>· Passing context<br>· When not to split | 🟡 Intermediate |
| **ReAct** | Reason, act (call a tool), observe the result, repeat. | · Reason<br>· Act<br>· Observe<br>· Example trace | 🟡 Intermediate |
| **Reflection** | The agent reviews its own output and tries again. | · Self-critique<br>· Retry with feedback<br>· Cost | 🟡 Intermediate |
| **Loop control and limits** | Max steps, time and cost budgets, stop conditions, so agents can't run away. | · Max steps<br>· Time and cost budgets<br>· Loop detection<br>· Graceful stop | 🟡 Intermediate |
| **State and checkpoints** | Saving an agent's progress so it can resume, retry or be inspected. | · What state holds<br>· Checkpoint after each step<br>· Resume after failure<br>· Time-travel debugging | 🟡 Intermediate |
| **Human-in-the-loop** | Approval before write or risky actions, and review of uncertain results. | · Approval gates<br>· Review queues<br>· Interrupt and resume | 🟢 Beginner |
| **Multi-agent systems** | Several specialised agents coordinating; when it helps and when it just adds cost. | · Roles<br>· Hand-offs<br>· Shared state<br>· When it hurts | 🔴 Advanced |
| **Agent-to-agent protocols (A2A)** ⚠️ | An open way for agents from different vendors to discover each other and exchange tasks. | · Agent card<br>· Tasks and messages<br>· A2A vs MCP<br>· Security | 🔴 Advanced |
| **Computer use** | Agents that operate a screen through screenshots, mouse and keyboard. | · Screenshots<br>· Mouse and keyboard actions<br>· Risks | 🔴 Advanced |
| **Sandboxed execution** | Running agent-written code in an isolated environment. | · Containers<br>· Network limits<br>· File system limits | 🟡 Intermediate |
| **Testing and debugging agents** | Trace every step, build task eval sets, replay failures. | · Tracing each step<br>· Task eval sets<br>· Replaying failures | 🟡 Intermediate |
| **Framework or plain SDK** | When a framework saves work and when calling the model SDK directly is simpler. | · What frameworks add<br>· Lock-in and complexity<br>· Decision guide<br>· Graph-based frameworks (for example LangGraph)<br>· Vendor agent SDKs (for example OpenAI Agents SDK) | 🟡 Intermediate |

## 08. Model Context Protocol (MCP): One standard to connect AI apps to tools and data

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **What MCP is and why** | An open standard so one tool server works with many AI apps, instead of custom code per pair. | · The N×M integration problem<br>· One server, many clients<br>· Open specification | 🟢 Beginner |
| **Host, client and server** | The AI app is the host; it runs one client per connection; each server offers capabilities. | · Host<br>· Client<br>· Server<br>· One client per server connection | 🟢 Beginner |
| **MCP vs REST** | JSON-RPC messages in a session with capability negotiation and self-describing tools, vs HTTP verbs on fixed URLs. | · Messages vs endpoints<br>· Session vs stateless<br>· Discovery at runtime<br>· When REST is enough | 🟡 Intermediate |
| **JSON-RPC 2.0 messages** | Requests, responses and notifications as small JSON objects with a method and an id. | · Requests<br>· Responses<br>· Notifications<br>· Errors | 🟡 Intermediate |
| **Lifecycle and capability negotiation** | The initialize handshake where client and server agree on versions and features. | · initialize<br>· Version agreement<br>· Capabilities<br>· Shutdown | 🟡 Intermediate |
| **Transports** | stdio for local servers, Streamable HTTP for remote ones. | · stdio<br>· Streamable HTTP<br>· Choosing a transport | 🟡 Intermediate |
| **Server features** | Tools (actions), resources (data to read) and prompts (reusable templates). | · Tools<br>· Resources<br>· Prompts<br>· Tool annotations | 🟢 Beginner |
| **Client features** | Sampling (server asks the client's model), roots (allowed folders), elicitation (ask the user). | · Sampling<br>· Roots<br>· Elicitation | 🟡 Intermediate |
| **Notifications** | Server-sent updates, for example when its tool list changes. | · list_changed<br>· Progress<br>· Logging | 🟡 Intermediate |
| **Authorization (OAuth 2.1)** | How remote servers check tokens; the token must be issued for that server. | · Authorization server<br>· Token audience checks<br>· Dynamic client registration<br>· Scopes | 🔴 Advanced |
| **MCP security risks** | Tool poisoning, prompt injection through tool results, confused deputy, token passthrough. | · Tool poisoning<br>· Prompt injection via tool results<br>· Confused deputy<br>· Token passthrough<br>· Over-broad permissions | 🔴 Advanced |
| **Building an MCP server** | Use an official SDK, clear tool names, descriptions and schemas, host it, test it. | · Official SDKs<br>· Tool names, descriptions and schemas<br>· Hosting<br>· Testing with an inspector | 🟡 Intermediate |
| **Scaling MCP** | Sessions are stateful: plan session affinity and load-test many sessions at once. | · Stateful sessions<br>· Session affinity<br>· Load testing many sessions<br>· Horizontal scaling | 🔴 Advanced |
| **MCP gateway** | A proxy in front of MCP servers that handles sign-in, policies, rate limits, logging and routing for many servers in one place. | · Single entry point<br>· Authentication and authorization<br>· Rate limits and quotas<br>· Logging and monitoring<br>· Routing to many servers | 🟡 Intermediate |
| **Exposing REST APIs as MCP tools** | Wrapping an existing API so each operation becomes a tool that agents can discover and call. | · From OpenAPI to tools<br>· Choosing which operations<br>· Writing good tool descriptions | 🟡 Intermediate |
| **MCP registries and catalogs** | A central list of approved MCP servers with owners, versions and status, so teams reuse instead of rebuild. | · What to register<br>· Owners and approval<br>· Versioning<br>· Discovery for teams | 🟡 Intermediate |
| **Gateway limits and trade-offs** | What gateways may not cover yet (for example only tools, not resources or prompts), extra latency, and session handling. | · Feature coverage (tools vs resources and prompts)<br>· Added latency<br>· Session handling<br>· Vendor lock-in | 🔴 Advanced |

# Part 3. How LLMs work: Tokens, vectors, embeddings and the transformer

## 09. Under the hood: Tokens, vectors, embeddings and transformers

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Tokenizer (BPE)** | The algorithm that splits text into tokens by merging frequent character pairs; why 'unbelievable' may be 3 tokens. | · Byte-pair encoding step by step<br>· Vocabulary size<br>· Token IDs<br>· Special tokens<br>· Why numbers and code split oddly | 🟡 Intermediate |
| **Vector** | An ordered list of numbers; it places something as a point in a space with many dimensions. | · A list of numbers<br>· Dimensions<br>· Length (magnitude)<br>· Direction | 🟢 Beginner |
| **Embedding** | A vector made by a model so that texts with similar meaning land close together. | · From text to numbers<br>· What each number stands for<br>· Word vs sentence embeddings<br>· Context changes the vector<br>· Same model for query and documents | 🟢 Beginner |
| **Similarity and distance** | How closeness between vectors is measured: cosine similarity, dot product, Euclidean distance. | · Cosine similarity<br>· Dot product<br>· Euclidean distance<br>· Normalised vectors<br>· Which metric when | 🟢 Beginner |
| **Semantic search** | Search by meaning: embed the query, then return the stored items whose embeddings are nearest. | · Embed the query<br>· Find nearest neighbours<br>· Top-k results<br>· Where it fails: exact codes and names | 🟢 Beginner |
| **Transformer** | The neural network design behind LLMs: stacked attention and feed-forward layers. | · Encoder vs decoder<br>· Layers and blocks<br>· Attention + feed-forward<br>· Residual connections and normalisation | 🟡 Intermediate |
| **Attention** | Lets each token look at every other token and decide how much each one matters (query, key, value). | · Query, key, value<br>· Attention weights<br>· Multi-head attention<br>· Self vs cross attention<br>· Cost grows with length | 🟡 Intermediate |
| **Positional encoding** | Tells the model the order of tokens (sinusoidal, learned, RoPE). | · Why order matters<br>· Sinusoidal<br>· Learned<br>· RoPE<br>· Extending context length | 🟡 Intermediate |
| **Mixture of experts** | Each token is sent to a few expert sub-networks, so the model is big but each step is cheap. | · Router<br>· Experts<br>· Active vs total parameters<br>· Trade-offs | 🔴 Advanced |
| **Scaling laws** | Measured rules for how quality improves with more parameters, data and compute. | · Parameters, data, compute<br>· Kaplan vs Chinchilla<br>· What it means for model choice | 🟡 Intermediate |

# Part 4. Knowledge and retrieval: Vector search, RAG, context and memory

## 10. Vector databases and search: How retrieval actually works

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **What a vector database is** | A store that keeps vectors with their text and metadata and finds the nearest ones fast. | · Vectors + text + metadata<br>· Collections and indexes<br>· CRUD and upserts<br>· Vector DB vs search engine vs library | 🟢 Beginner |
| **Exact (flat) vs approximate search** | Compare against every vector (exact, slow at scale) or use an index that is fast and nearly exact. | · Brute force<br>· Recall vs speed<br>· When exact is fine | 🟡 Intermediate |
| **HNSW** | A layered graph index: search hops from coarse to fine layers toward the nearest neighbours. | · Layered graph<br>· Search walk<br>· Parameters M and ef<br>· Memory cost | 🟡 Intermediate |
| **IVF and product quantization** | Cluster vectors into buckets and compress them to search huge collections in less memory. | · Clustering into lists<br>· nprobe<br>· Compressing vectors<br>· Accuracy trade-off | 🔴 Advanced |
| **On-disk indexes (DiskANN)** | Graph indexes designed to live on SSD so billions of vectors fit without huge RAM. | · SSD-based graphs<br>· Billions of vectors<br>· Latency | 🔴 Advanced |
| **Keyword search: inverted index, TF-IDF, BM25** | Classic search that scores documents by matching words, word rarity and document length. | · Inverted index<br>· Term frequency<br>· Inverse document frequency<br>· BM25 scoring<br>· Analyzers and stemming | 🟡 Intermediate |
| **Hybrid search and RRF** | Run keyword and vector search together and merge the two ranked lists with Reciprocal Rank Fusion. | · Why combine<br>· Reciprocal Rank Fusion step by step<br>· Weighting<br>· When hybrid wins | 🟡 Intermediate |
| **Metadata and filtering** | Store fields like source, date, version, and filter before or after the vector search. | · What metadata to store<br>· Pre-filter vs post-filter<br>· Filter performance | 🟡 Intermediate |
| **Security trimming** | Filter results by the user's access groups so nobody sees documents they should not. | · Access groups on chunks<br>· Filtering by user identity<br>· Keeping permissions in sync | 🟡 Intermediate |
| **Reranking** | Re-score the top results with a stronger model (cross-encoder, semantic ranker) for precision. | · Bi-encoder vs cross-encoder<br>· Semantic ranker<br>· Top-k then rerank<br>· Latency cost | 🟡 Intermediate |
| **Dense, sparse and multi-vector** | One vector per text, learned keyword weights (SPLADE), or one vector per token (ColBERT). | · Dense vectors<br>· Sparse (SPLADE)<br>· Multi-vector (ColBERT) | 🔴 Advanced |
| **Vectors inside Postgres (pgvector)** | Adding vector search to an ordinary relational database. | · Vector column type<br>· HNSW and IVFFlat indexes<br>· SQL filters with vectors<br>· When it is enough | 🟡 Intermediate |
| **Text similarity toolkit** | Cosine on embeddings for meaning, BM25 or Jaccard for exact words, cross-encoder for accuracy, LLM judge for nuance. | · Cosine on embeddings<br>· BM25 and Jaccard<br>· Cross-encoder<br>· LLM as judge<br>· Picking one | 🟡 Intermediate |
| **Choosing a vector store** | Where the data lives, hybrid and filter needs, scale, latency, managed or self-hosted, networking, cost. | · Where data already lives<br>· Hybrid and filter needs<br>· Scale and latency<br>· Managed vs self-hosted<br>· Networking and cost | 🟡 Intermediate |

## 11. Retrieval (RAG): Giving models your knowledge

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **RAG end to end** | Ingest, extract, clean, chunk, embed, index; then retrieve, ground the prompt, answer with citations. | · Ingestion pipeline<br>· Query pipeline<br>· Grounding the prompt<br>· Citations | 🟢 Beginner |
| **Ingestion and connectors** | Getting data from source systems: drivers, pipelines, batch vs change-driven updates. | · Source systems<br>· Batch vs event-driven<br>· Change detection<br>· Pipelines and orchestration | 🟡 Intermediate |
| **Parsing, OCR and layout** | Pulling text, tables and headings out of PDFs and scans; plain text loses table structure. | · Text extraction<br>· OCR for scans<br>· Layout models<br>· Tables and headings | 🟡 Intermediate |
| **Cleaning and deduplication** | Remove headers, footers and boilerplate, drop duplicates by hash, remove personal data you don't need. | · Boilerplate removal<br>· Hash and near-duplicate<br>· Language detection<br>· PII removal | 🟡 Intermediate |
| **Chunking strategies** | Fixed size with overlap, recursive, structure-aware (headings, whole tables), semantic. | · Fixed size + overlap<br>· Recursive<br>· Structure-aware<br>· Semantic<br>· Testing chunk size | 🟢 Beginner |
| **Parent-child chunking** | Search small chunks, return their larger parent for context. | · Small for search, large for answers<br>· Linking child to parent<br>· Choosing sizes<br>· Trade-offs | 🟡 Intermediate |
| **Contextual retrieval** ⚠️ | Adding a short summary of where a chunk comes from before embedding it. | · Lost context in chunks<br>· Generating context per chunk<br>· Cost and caching<br>· Gains reported | 🟡 Intermediate |
| **Choosing an embedding model** | Quality, dimensions, cost, language; changing the model means re-embedding everything. | · Quality on your data<br>· Dimensions<br>· Cost<br>· Languages<br>· Re-embedding on change | 🟡 Intermediate |
| **What to store per chunk** | Text, vector, source, page, title, date, version, access groups, status; never secrets. | · Text and vector<br>· Source, page, title<br>· Date and version<br>· Access groups<br>· What not to store | 🟡 Intermediate |
| **Query rewriting** | Reformulate or expand the user's question (multi-query, HyDE) to find more of the right chunks. | · Rewrite<br>· Multi-query<br>· HyDE<br>· Decomposition | 🟡 Intermediate |
| **HyDE (hypothetical document embeddings)** | Embed a made-up answer instead of the question to find real documents. | · Question vs answer embeddings<br>· Generate then embed<br>· When it helps<br>· Risks | 🟡 Intermediate |
| **Grounded answers and citations** | Instruct the model to answer only from the context, say when it doesn't know, and cite sources. | · Answer only from context<br>· Saying 'I don't know'<br>· Citation formats<br>· Checking citations | 🟢 Beginner |
| **Keeping the index fresh** | Incremental indexing, handling deletes, versioning documents. | · Incremental indexing<br>· Deletes<br>· Versioning<br>· Scheduling | 🟡 Intermediate |
| **RAG failure modes** | Missed retrieval, wrong chunk size, lost-in-the-middle, stale data, leaking restricted documents. | · Missed retrieval<br>· Wrong chunk size<br>· Lost in the middle<br>· Stale data<br>· Leaking restricted docs | 🟡 Intermediate |
| **GraphRAG** | Build a knowledge graph from documents and retrieve over it for multi-hop questions. | · Entity extraction<br>· Community summaries<br>· Local vs global queries<br>· Cost | 🔴 Advanced |
| **Agentic RAG** | An agent decides when, what and where to retrieve and loops until it has enough. | · Retrieval as a tool<br>· Iterative search<br>· Choosing sources<br>· Stopping | 🔴 Advanced |

## 12. Context engineering and memory: What goes into the window, and when

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Prompt vs context vs harness engineering** | Wording the request, choosing what information the model sees, and building the runtime around it. | · Prompt: the wording<br>· Context: what the model sees<br>· Harness: the runtime around it | 🟢 Beginner |
| **Context management** | Deciding what enters the context window at each step and what stays out. | · Context budget<br>· What goes in<br>· Ordering | 🟡 Intermediate |
| **Memory types** | Short-term (the conversation), long-term (facts across sessions), episodic (past events), semantic (searchable knowledge). | · Short-term<br>· Long-term<br>· Episodic<br>· Semantic | 🟢 Beginner |
| **Building long-term memory** | Extract facts, store them, retrieve the relevant ones each turn, let users view and delete them. | · Extract facts<br>· Store<br>· Retrieve per turn<br>· Update and forget<br>· User control and privacy | 🟡 Intermediate |
| **Conversations longer than the window** | Summarise, trim, or retrieve only the relevant history. | · Trimming<br>· Summaries<br>· Retrieving old turns | 🟡 Intermediate |
| **Compaction** | Summarising history when context grows too long, keeping what matters. | · When to compact<br>· What to keep<br>· Quality loss | 🟡 Intermediate |
| **Agent skills** | A packaged capability (instructions, scripts, resources) that an agent loads only when a task needs it. | · Instructions + scripts + resources<br>· Loading on demand<br>· Skill structure | 🟡 Intermediate |
| **Skill vs agent** | Build a skill for repeatable know-how; build a separate agent only for a different role, context or permissions. | · Know-how vs role<br>· Context and permissions<br>· Decision guide | 🟡 Intermediate |
| **Subagents** | Hand a subtask to a child agent with its own clean context and return only the result. | · Clean context<br>· Returning results<br>· Parallel subagents | 🟡 Intermediate |
| **Just-in-time retrieval** | Fetch data at the moment it is needed instead of loading everything up front. | · Fetch on demand<br>· Tools for lookup<br>· vs preloading | 🟡 Intermediate |
| **Structured note-taking** | The agent writes notes and to-do lists to files to keep state over long tasks. | · To-do files<br>· Progress notes<br>· Resuming work | 🟡 Intermediate |
| **AI jargon map** | Prompt, context and harness engineering, agentic vs agent, RAG vs search: what each term covers and where they overlap. | · Prompt vs context vs harness engineering<br>· Agent vs agentic workflow<br>· RAG vs search vs memory<br>· Model vs system vs product | 🟢 Beginner |

# Part 5. Ship it: Evaluate, deploy, build the front end, operate

## 13. Evaluation: Knowing whether it works

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Why evaluate** | LLM output varies; you need numbers to compare prompts, models and releases. | · Non-deterministic output<br>· Comparing versions<br>· Release gates | 🟢 Beginner |
| **Golden datasets** | A curated set of questions with expected answers for your own use case. | · Collecting questions<br>· Expected answers<br>· Coverage<br>· Keeping it fresh | 🟢 Beginner |
| **Error analysis** | Reading failures by hand and grouping them to find what to fix first. | · Sample failures<br>· Open coding of causes<br>· Count by category<br>· Turn into tests | 🟡 Intermediate |
| **Human labeling** | Getting people to label answers consistently. | · Guidelines<br>· Agreement between labelers<br>· Sampling<br>· Cost | 🟡 Intermediate |
| **Synthetic test data** | Using a model to create test cases, then checking them. | · Generate questions<br>· Filter and review<br>· Coverage gaps<br>· Bias risk | 🟡 Intermediate |
| **Benchmarks** | Public test suites and their limits. | · Common benchmarks<br>· Leaderboards<br>· Limits | 🟢 Beginner |
| **LLM-as-judge** | An LLM grades answers against a rubric; check it against human ratings. | · Rubrics<br>· Pairwise vs single<br>· Bias<br>· Calibrating with humans | 🟡 Intermediate |
| **Pairwise comparison and rubric scoring** | Judge two answers side by side, or score one against a rubric. | · Pairwise preference<br>· Position bias<br>· Rubric criteria<br>· Calibrating with humans | 🟡 Intermediate |
| **Retrieval metrics** | recall@k, precision@k, MRR, nDCG: did we find the right chunks? | · recall@k<br>· precision@k<br>· MRR<br>· nDCG | 🟡 Intermediate |
| **Answer metrics** | Groundedness (faithfulness), relevance and completeness of the answer. | · Groundedness<br>· Relevance<br>· Completeness<br>· Tools (RAGAS and others) | 🟡 Intermediate |
| **RAG evaluation: faithfulness, relevance, context precision** | Metrics that separate retrieval problems from generation problems. | · Faithfulness<br>· Answer relevance<br>· Context precision and recall<br>· Reading the scores together | 🟡 Intermediate |
| **Hallucination detection** | Groundedness checks, citation checks, low logprobs, comparing several answers, human review. | · Groundedness checks<br>· Citation checks<br>· Low logprobs<br>· Self-consistency<br>· Human review | 🟡 Intermediate |
| **Trajectory evaluation** | Grade an agent's whole sequence of steps and tool calls, not only the final answer. | · Step-level grading<br>· Tool call correctness<br>· Efficiency | 🔴 Advanced |
| **Tool call accuracy** | Did the agent pick the right tool with the right arguments? | · Expected vs actual calls<br>· Argument matching<br>· Order and necessity<br>· Scoring | 🟡 Intermediate |
| **Regression tests and eval gates** | Run evals on every change and block releases that get worse. | · CI evals<br>· Thresholds<br>· Blocking releases | 🟢 Beginner |
| **Online A/B evaluation** | Compare variants on live traffic with user and business metrics. | · Traffic split<br>· User metrics<br>· Business KPIs | 🟡 Intermediate |

## 14. Backend for AI apps: Data, queues and jobs behind an AI service

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Async and await** | Doing other work while waiting for slow calls such as an LLM response. | · Blocking vs non-blocking<br>· Event loop<br>· Concurrent LLM calls<br>· Common mistakes | 🟢 Beginner |
| **SQL vs NoSQL** | Tables with a fixed schema versus flexible documents, keys and graphs. | · Relational tables and joins<br>· Document and key-value stores<br>· Consistency and scale<br>· Choosing for an AI app | 🟢 Beginner |
| **Database indexing** | A lookup structure that makes queries fast at the cost of writes and space. | · Full scan vs index<br>· B-tree idea<br>· Composite indexes<br>· When indexes hurt | 🟡 Intermediate |
| **Transactions and ACID** | Making several changes succeed or fail together. | · Atomicity<br>· Consistency<br>· Isolation<br>· Durability | 🟡 Intermediate |
| **Caching with Redis** | Keeping hot results in fast memory in front of slower systems. | · Cache-aside pattern<br>· TTL and eviction<br>· Cache invalidation<br>· What to cache in an AI app | 🟢 Beginner |
| **Message queues** | A buffer between producers and consumers so work can be spread out and retried. | · Producers and consumers<br>· At-least-once delivery<br>· Dead-letter queues<br>· Back-pressure | 🟡 Intermediate |
| **Background jobs** | Running slow work outside the request, such as embedding a document. | · Why not inline<br>· Workers<br>· Job status and results<br>· Retries and failure | 🟡 Intermediate |
| **Rate limiting** | Capping how many requests a client can send, to protect the service and the bill. | · Fixed window<br>· Token bucket<br>· Per user, per key, per tenant<br>· 429 and Retry-After | 🟡 Intermediate |
| **Idempotency keys** | Making a retried request safe: doing it twice has the effect of once. | · Why retries duplicate work<br>· Client-sent key<br>· Storing results by key<br>· Where it matters for LLM calls | 🟡 Intermediate |
| **File uploads to object storage** | Sending large files straight to storage such as S3 using short-lived signed URLs. | · Why not through the API server<br>· Pre-signed URLs<br>· Multipart upload<br>· Scanning and limits | 🟢 Beginner |
| **Pagination** | Returning big result lists in pages. | · Offset and limit<br>· Cursor-based paging<br>· Stable ordering<br>· Paging search results | 🟢 Beginner |
| **Application logging and metrics** | Structured logs and counters that show what the service did. | · Structured logs<br>· Log levels<br>· Request IDs<br>· Metrics and alerts | 🟢 Beginner |

## 15. LLM integration and deployment: Calling models reliably in production

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Prompt cache vs semantic cache** | Reuse a processed prompt prefix, or reuse a whole answer for a similar question. | · Prefix caching<br>· Answer caching<br>· Similarity threshold<br>· Invalidation | 🟡 Intermediate |
| **AI gateway** | A proxy in front of models for keys, token limits per team, load balancing, caching and logging. | · Keys and identity<br>· Token limits per team<br>· Load balancing<br>· Caching<br>· Logging | 🟡 Intermediate |
| **Model routing and fallbacks** | Choose a model per request and switch to another when one fails. | · Routing rules<br>· Health checks<br>· Failover | 🟡 Intermediate |
| **Serving engines** | Software that hosts open models efficiently (vLLM, SGLang, TGI, Ollama). | · vLLM<br>· SGLang<br>· TGI<br>· Ollama<br>· Choosing one | 🟡 Intermediate |
| **Serving metrics: time to first token, throughput and latency** | The numbers that describe how fast and how much a model serves. | · Time to first token<br>· Tokens per second<br>· Throughput vs latency<br>· P95 under load | 🟡 Intermediate |
| **GPU vs API cost** | When running your own GPUs beats paying per token, and when it does not. | · Per-token vs per-hour<br>· Utilisation<br>· Break-even<br>· Hidden costs | 🟡 Intermediate |
| **Load balancing and autoscaling** | Spread traffic across deployments and scale replicas with demand. | · Across deployments<br>· Across regions<br>· Scale to zero | 🟡 Intermediate |
| **Quotas and capacity** | Tokens-per-minute quotas, regions, provisioned vs pay-as-you-go capacity. | · Tokens per minute<br>· Provisioned vs pay-as-you-go<br>· Regions | 🟡 Intermediate |
| **Batch inference** | Running many requests offline at lower cost. | · Batch APIs<br>· When latency does not matter<br>· Cost savings<br>· Result handling | 🟡 Intermediate |
| **Async pipelines for long AI jobs** | Queue, process, store and notify for jobs that take minutes. | · Submit and poll<br>· Webhooks<br>· Progress and cancellation<br>· Failure handling | 🟡 Intermediate |
| **Multi-tenant design** | Serving many customers from one system without mixing their data or budgets. | · Tenant isolation<br>· Per-tenant quotas<br>· Per-tenant indexes<br>· Noisy neighbours | 🟡 Intermediate |
| **On-device models** | Running small models on phones, laptops or edge hardware. | · Small models<br>· Quantized formats<br>· Privacy and offline | 🟡 Intermediate |

## 16. AI front ends: Good UX for AI features

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Streaming UI** | Show partial output, loading states and a cancel button. | · Partial rendering<br>· Loading states<br>· Cancel button | 🟢 Beginner |
| **Showing sources and uncertainty** | Citations, confidence and 'why this result' so users can trust and check. | · Citations<br>· Confidence<br>· 'Why this result' | 🟢 Beginner |
| **Collecting feedback** | Thumbs up or down and comments, logged to improve prompts and models. | · Thumbs up/down<br>· Comments<br>· Logging for improvement | 🟢 Beginner |
| **Chat state and history** | Store sessions, manage context limits, resume multi-step flows. | · Session storage<br>· Context limits<br>· Resuming flows | 🟡 Intermediate |
| **Securing the front end** | No keys in the browser; sign users in and call models through a backend. | · No keys in the browser<br>· Sign-in<br>· Backend proxy | 🟢 Beginner |

## 17. LLMOps: Operating AI systems

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Observability** | Log inputs, outputs, latency, errors and token usage for every call. | · What to log<br>· Latency and errors<br>· Token usage<br>· Privacy in logs | 🟢 Beginner |
| **Tracing** | Follow one request across chained calls and tools as spans (OpenTelemetry). | · Spans and traces<br>· Nested calls and tools<br>· Trace IDs end to end | 🟡 Intermediate |
| **OpenTelemetry for GenAI** | The open standard for traces and metrics, with conventions for LLM calls, tokens and tool use, so any tool can read your data. | · Semantic conventions for LLM calls<br>· Token and cost attributes<br>· Exporters<br>· Vendor-neutral data | 🟡 Intermediate |
| **Observability tool landscape** | The types of tools for tracing, evaluation and monitoring of LLM apps, and how to choose between them. | · Tracing platforms<br>· Evaluation platforms<br>· Experiment tracking<br>· Open source vs managed<br>· Choosing one | 🟡 Intermediate |
| **Cost tracking** | Measure token spend per user, feature and model; budgets and alerts. | · Per user, feature, model<br>· Budgets and alerts<br>· Cost dashboards | 🟢 Beginner |
| **Latency percentiles (P50, P95, P99)** | Why averages hide slow requests and how percentiles show them. | · Average vs percentile<br>· Reading P95<br>· Tail latency<br>· Setting targets | 🟢 Beginner |
| **Cost optimization playbook** | Ordered steps to cut LLM spend without hurting quality. | · Measure first<br>· Cache and route<br>· Shorten prompts<br>· Smaller models | 🟡 Intermediate |
| **Prompt versioning** | Keep prompts in code or a registry with versions, reviews and rollbacks. | · Prompts in code<br>· Prompt registries<br>· Rollback | 🟢 Beginner |
| **Versioning models, prompts and data together** | Record which model, prompt and data produced each result, for reproducibility. | · Lineage<br>· Reproducibility<br>· Tags | 🟡 Intermediate |
| **CI/CD for AI services** | Build, test, eval gate, deploy, roll back. | · Build and test<br>· Eval gate<br>· Deploy<br>· Rollback | 🟡 Intermediate |
| **Safe rollout** | Canary, blue-green, shadow traffic and feature flags for new models or prompts. | · Canary<br>· Blue-green<br>· Shadow traffic<br>· Feature flags | 🟡 Intermediate |
| **Production monitoring** | Latency, errors, cost, drift and quality signals, with alerts. | · Latency<br>· Errors<br>· Cost<br>· Drift<br>· Quality signals | 🟡 Intermediate |
| **Feedback loops** | Turn user feedback and failures into new test cases and fixes. | · Collect<br>· Triage<br>· Add to test set<br>· Fix | 🟡 Intermediate |
| **Model registry** | A catalog of model versions with owners, metadata and approval status. | · Versions<br>· Metadata<br>· Approval stages | 🟡 Intermediate |
| **Continual learning** | Updating models over time without forgetting what they knew. | · Updating over time<br>· Forgetting<br>· When to retrain | 🔴 Advanced |

# Part 6. Safe and responsible AI: Security, governance and responsible AI

## 18. Safety and security: Protecting AI systems from misuse and attack

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Guardrails** | Input and output checks that enforce policy: topic, format, toxicity, groundedness. | · Input checks<br>· Output checks<br>· Topic and format rules<br>· Groundedness checks | 🟢 Beginner |
| **Prompt injection: direct and indirect** | Attacks typed by the user, or hidden in documents and tool results the model reads. | · Direct injection<br>· Indirect via documents and tools<br>· Defences<br>· Prompt shields | 🟡 Intermediate |
| **Jailbreaks** | Prompts crafted to get around a model's safety training. | · Common techniques<br>· Defences<br>· Testing | 🟡 Intermediate |
| **OWASP Top 10 for LLM applications** | A community checklist of the most common LLM app risks. | · What the list is<br>· Main risks<br>· Mapping to controls<br>· Using it in reviews | 🟢 Beginner |
| **PII redaction** | Detect and mask personal data before and after model calls. | · Detecting PII<br>· Masking<br>· Before and after model calls | 🟢 Beginner |
| **Content moderation** | Classify and filter harmful content. | · Harm categories<br>· Severity levels<br>· Blocking vs flagging | 🟢 Beginner |
| **Least-privilege tools** | Give agents only the tools and scopes they need; approval for write actions. | · Scopes<br>· Read-only by default<br>· Approvals for writes | 🟡 Intermediate |
| **Secrets management and key rotation** | Keeping API keys out of code and replacing them on a schedule. | · Secret stores<br>· Never in prompts or repos<br>· Rotation<br>· Short-lived credentials | 🟡 Intermediate |
| **Authorization for agents** | Deciding what an agent may do for which user. | · Agent acts for a user<br>· Scopes per tool<br>· On-behalf-of tokens<br>· Audit | 🟡 Intermediate |
| **Red teaming** | Attack your own system before release to find failures. | · Attack planning<br>· Automated red teaming<br>· Reporting and fixing | 🟡 Intermediate |
| **Data leakage and exfiltration** | How sensitive data escapes through prompts, outputs, logs or tool calls, and how to stop it. | · Leaks through outputs<br>· Leaks through logs<br>· Exfiltration via tools and links<br>· Prevention | 🟡 Intermediate |
| **Data poisoning** | Bad data placed in training or retrieval sources to steer a model. | · Training-time poisoning<br>· Poisoned documents in RAG<br>· Detection<br>· Provenance | 🟡 Intermediate |
| **Secure AI architecture** | Private networking, managed identities, secrets in a vault, and no keys in clients. | · Private endpoints<br>· Managed identities<br>· Secrets in a vault<br>· Network isolation | 🟡 Intermediate |

## 19. Governance and Responsible AI: Rules, accountability and trust

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **What AI governance is** | The policies, roles and processes that decide which AI is built, how it is checked, and who is accountable. | · Policies<br>· Roles and responsibilities<br>· Processes and approvals<br>· Governance vs compliance | 🟢 Beginner |
| **Responsible AI principles** | Fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability, and how to achieve each. | · Fairness<br>· Reliability and safety<br>· Privacy and security<br>· Inclusiveness<br>· Transparency<br>· Accountability | 🟢 Beginner |
| **Fairness and bias** | How models can treat groups differently, and how to test and reduce it. | · Sources of bias<br>· Testing across groups<br>· Mitigation | 🟡 Intermediate |
| **Transparency and explainability** | Telling users they are using AI, showing sources, and explaining why a result was given. | · Disclosing AI use<br>· Showing sources<br>· Explaining decisions | 🟢 Beginner |
| **Human oversight and accountability** | Named owners, human review for high-impact decisions, and clear escalation. | · Named owners<br>· Human review<br>· Escalation paths | 🟢 Beginner |
| **AI risk assessment** | Rating each use case by impact and likelihood of harm before building it. | · Use-case inventory<br>· Impact and likelihood<br>· Risk tiers<br>· Mitigations | 🟡 Intermediate |
| **Model and system cards** | Short documents that describe what a model or AI system does, its limits and how it was tested. | · Intended use<br>· Limits<br>· Evaluation results<br>· Updates | 🟡 Intermediate |
| **Cataloguing AI assets** | Register models, prompts, agents and MCP servers with owners and approval status. | · Models<br>· Prompts<br>· Agents<br>· MCP servers<br>· Owners and status | 🟡 Intermediate |
| **Audit logs** | Records of who asked what and which actions the system took. | · What to record<br>· Retention<br>· Tamper evidence | 🟢 Beginner |
| **Data governance for AI** | Data lineage, consent, retention and residency for training data, prompts and outputs. | · Lineage<br>· Consent<br>· Retention<br>· Residency | 🟡 Intermediate |
| **Regulations and standards** | EU AI Act risk tiers, GDPR, NIST AI RMF and ISO/IEC 42001, in plain terms. | · EU AI Act risk tiers<br>· GDPR<br>· NIST AI RMF<br>· ISO/IEC 42001 | 🟡 Intermediate |
| **Responsible AI in practice** | Review boards, release checklists, impact assessments and incident response for AI. | · Review boards<br>· Release checklists<br>· Impact assessments<br>· Incident response | 🟡 Intermediate |

# Part 7. Go deeper: Fine-tuning, inference, knowledge engineering, frontier

## 20. Fine-tuning: Changing the weights

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **When to fine-tune** | For consistent format, style, a narrow task or lower cost; not for adding fresh knowledge. | · Format and style<br>· Narrow tasks<br>· Cost and latency<br>· Not for fresh knowledge | 🟡 Intermediate |
| **Training data preparation** | Collect, clean, format and split examples; quality beats quantity. | · Collecting examples<br>· Cleaning<br>· Formatting<br>· Train/validation split | 🟡 Intermediate |
| **SFT** | Supervised fine-tuning on input and ideal-output pairs. | · Input/output pairs<br>· Epochs and learning rate<br>· Overfitting | 🟡 Intermediate |
| **LoRA and QLoRA** | Train small add-on matrices instead of the whole model (on a compressed base for QLoRA). | · Adapters<br>· Rank<br>· Quantized base<br>· Merging adapters | 🟡 Intermediate |
| **RLHF** | Train a reward model from human preferences, then optimise the model against it. | · Preference data<br>· Reward model<br>· PPO | 🔴 Advanced |
| **DPO** | Learn directly from pairs of preferred and rejected answers, no reward model. | · Preferred vs rejected<br>· No reward model<br>· vs RLHF | 🔴 Advanced |
| **GRPO** | Reinforcement learning that compares a group of answers to each other, no value model. | · Group sampling<br>· Relative rewards<br>· No value model | 🔴 Advanced |
| **RLVR** | Reinforcement learning with rewards a program can check, like passing tests. | · Verifiable rewards<br>· Math and code<br>· Reward hacking | 🔴 Advanced |
| **Distillation** | Train a small student model on a large teacher model's outputs. | · Teacher and student<br>· Generating training data<br>· Quality vs size | 🟡 Intermediate |
| **Synthetic data** | Training or test data generated by an LLM, then filtered for quality. | · Generating examples<br>· Filtering<br>· Diversity<br>· Risks | 🟡 Intermediate |

## 21. Inference optimization: Faster and cheaper serving

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Quantization** | Store weights in fewer bits (8, 4) to save memory and speed up serving. | · Bits and precision<br>· INT8, INT4, FP8<br>· Quality loss<br>· Formats (GGUF, AWQ, GPTQ) | 🟡 Intermediate |
| **KV cache** | Keep past attention keys and values so each new token doesn't recompute them. | · What is cached<br>· Memory size<br>· Cache reuse across requests | 🟡 Intermediate |
| **Continuous batching** | Add and remove requests from the running batch at every step. | · Static vs continuous<br>· Throughput gains | 🔴 Advanced |
| **Speculative decoding** | A small model drafts tokens and the big model checks them in parallel. | · Draft model<br>· Verify in parallel<br>· Acceptance rate | 🔴 Advanced |
| **FlashAttention** | An attention implementation that avoids slow GPU memory reads and writes. | · Memory reads and writes<br>· Tiling<br>· Speed-ups | 🔴 Advanced |
| **PagedAttention** | Manage the KV cache in pages, like operating-system memory. | · Pages<br>· Fragmentation<br>· vLLM | 🔴 Advanced |
| **Parallelism** | Split a model or its work across GPUs: data, tensor, pipeline, expert. | · Data<br>· Tensor<br>· Pipeline<br>· Expert | 🔴 Advanced |
| **Prefill and decode split** | Run prompt processing and token generation on separate hardware. | · Prefill phase<br>· Decode phase<br>· Disaggregated serving | 🔴 Advanced |

## 22. Knowledge engineering: Turning information into context agents can use

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **RAG vs compiled knowledge** | RAG re-finds facts on every question; a compiled knowledge base is written once, kept up to date, and builds on itself. | · Re-finding vs maintaining<br>· When each fits | 🟢 Beginner |
| **The LLM Wiki pattern** | Raw sources, an LLM-maintained wiki of linked markdown pages, and a schema file; operations ingest, query and lint (Karpathy, 2026). | · Raw sources<br>· Wiki pages<br>· Schema file<br>· Ingest, query, lint<br>· index.md and log.md | 🟢 Beginner |
| **Open Knowledge Format (OKF)** | Open spec that formalises the LLM Wiki: a folder of markdown files with YAML frontmatter, one concept per file, a required type field, optional index.md and log.md (Google Cloud, v0.1, 2026). | · Markdown + YAML frontmatter<br>· The type field<br>· Concepts as files<br>· Bundles | 🟡 Intermediate |
| **Agent context files** | AGENTS.md, CLAUDE.md and similar files that tell an agent the conventions and workflows of a project. | · AGENTS.md<br>· CLAUDE.md<br>· What to put in them | 🟢 Beginner |
| **Knowledge graphs** | Facts stored as entities and relationships (subject, relation, object) that can be traversed and queried. | · Entities<br>· Relationships<br>· Triples<br>· Graph queries | 🟢 Beginner |
| **Ontologies and taxonomies** | The agreed vocabulary of a domain: types of things, their properties and how they relate. | · Classes<br>· Properties<br>· Hierarchies | 🟡 Intermediate |
| **Entity and relation extraction** | Using models to pull named things and their relationships out of text. | · Named entities<br>· Relations<br>· LLM-based extraction | 🟡 Intermediate |
| **Automatic ontology generation** | LLMs propose classes, properties and hierarchy from documents; humans review scope and hierarchy, the weak points. | · LLM-proposed classes<br>· Human review<br>· Weak points: scope and hierarchy | 🔴 Advanced |
| **Code and project knowledge graphs** | Map code, docs and media into a queryable graph (syntax trees for code, LLM extraction for the rest) so agents query instead of grepping. | · Syntax-tree extraction<br>· Docs and media<br>· Querying the graph | 🟡 Intermediate |
| **Agent memory layers** | A service between app and LLM that extracts facts from conversations, consolidates them and retrieves them per user, session or agent. | · Extract<br>· Consolidate<br>· Retrieve<br>· Scopes: user, session, agent | 🟡 Intermediate |
| **Graph memory** | Memory stored as a graph so relationships between people, facts and events can be followed. | · Facts as graphs<br>· Following relationships | 🔴 Advanced |
| **Knowledge linting and freshness** | Regular checks for contradictions, stale claims, orphan pages and missing links. | · Contradictions<br>· Stale claims<br>· Orphan pages<br>· Missing links | 🟡 Intermediate |

## 23. Frontier: Emerging ideas, re-checked every quarter

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Decision models (Jev)** ⚠️ | Non-text models that output typed decisions with probabilities; related to JEPA world-model research. | · Typed decisions<br>· Probabilities<br>· JEPA world models | 🔴 Advanced |
| **Harness engineering** | Designing the runtime around a model: tools, loop, context, permissions. | · Tools<br>· Loop<br>· Context<br>· Permissions | 🔴 Advanced |
| **Loop engineering** | Designing agent loops: stop conditions, retries, verification steps. | · Stop conditions<br>· Retries<br>· Verification steps | 🔴 Advanced |
| **Recursive LMs** | The model treats long input as an environment it inspects with code and calls itself on (arXiv 2512.24601). | · Input as environment<br>· Self-calls on parts<br>· Long inputs | 🔴 Advanced |
| **Contrastive LMs** ⚠️ | Language models using contrastive training objectives or decoding. | · Contrastive objectives<br>· Contrastive decoding | 🔴 Advanced |
| **Verifier engineering** | Building checkers (tests, graders, reward models) that score outputs for RL and selection. | · Tests<br>· Graders<br>· Reward models | 🔴 Advanced |
| **WebMCP** | Draft W3C community proposal letting web pages expose tools to in-browser agents; Chrome preview. | · Declarative API<br>· Imperative API<br>· Browser support | 🔴 Advanced |
| **Forkable agent runs** ⚠️ | Snapshotting agent state so runs can be branched, replayed or explored in parallel. | · Snapshots<br>· Branching<br>· Replay | 🔴 Advanced |

# Part 8. Architect practice: Turn what you learned into clear design answers

## 24. Architect practice: Answering design questions clearly

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **The architect answer pattern** | Answer every question as What, How, With what, Why, Risks and operations; the How is what shows real understanding. | · What: one line<br>· How: the mechanism<br>· With what: services and tools<br>· Why: trade-offs and the option not chosen<br>· Risks and operations | 🟢 Beginner |

# Part 9. Reference: Look-up pages

## 25. Reference: Look-up pages

| Lesson | What it is | Sub-topics | Level |
|---|---|---|---|
| **Glossary** | One-line plain definitions of every term on the site, linked to its page. | · One-line definitions<br>· Links to topic pages<br>· Common abbreviations | 🟢 Beginner |

## Key papers

| Year | Paper | arXiv | Chapter | Level |
|---|---|---|---|---|
| 2013 | Efficient Estimation of Word Representations in Vector Space (word2vec) | [1301.3781](https://arxiv.org/abs/1301.3781) | 09-under-the-hood | 🟢 Beginner |
| 2015 | Neural Machine Translation of Rare Words with Subword Units (BPE) | [1508.07909](https://arxiv.org/abs/1508.07909) | 09-under-the-hood | 🟡 Intermediate |
| 2016 | Efficient and robust ANN search using HNSW graphs | [1603.09320](https://arxiv.org/abs/1603.09320) | 10-vector-search | 🟡 Intermediate |
| 2017 | Attention Is All You Need | [1706.03762](https://arxiv.org/abs/1706.03762) | 09-under-the-hood | 🟢 Beginner |
| 2017 | Outrageously Large Neural Networks (Mixture of Experts) | [1701.06538](https://arxiv.org/abs/1701.06538) | 09-under-the-hood | 🔴 Advanced |
| 2018 | BERT | [1810.04805](https://arxiv.org/abs/1810.04805) | 09-under-the-hood | 🟡 Intermediate |
| 2019 | Sentence-BERT | [1908.10084](https://arxiv.org/abs/1908.10084) | 10-vector-search | 🟡 Intermediate |
| 2019 | The Curious Case of Neural Text Degeneration (top_p) | [1904.09751](https://arxiv.org/abs/1904.09751) | 04-generation-parameters | 🟡 Intermediate |
| 2020 | Scaling Laws for Neural Language Models | [2001.08361](https://arxiv.org/abs/2001.08361) | 09-under-the-hood | 🟡 Intermediate |
| 2020 | Language Models are Few-Shot Learners (GPT-3) | [2005.14165](https://arxiv.org/abs/2005.14165) | 01-llm-basics | 🟢 Beginner |
| 2020 | Retrieval-Augmented Generation for Knowledge-Intensive NLP | [2005.11401](https://arxiv.org/abs/2005.11401) | 11-rag | 🟢 Beginner |
| 2020 | Dense Passage Retrieval | [2004.04906](https://arxiv.org/abs/2004.04906) | 10-vector-search | 🟡 Intermediate |
| 2020 | ColBERT | [2004.12832](https://arxiv.org/abs/2004.12832) | 10-vector-search | 🔴 Advanced |
| 2021 | RoFormer (RoPE) | [2104.09864](https://arxiv.org/abs/2104.09864) | 09-under-the-hood | 🔴 Advanced |
| 2021 | LoRA | [2106.09685](https://arxiv.org/abs/2106.09685) | 20-fine-tuning | 🟡 Intermediate |
| 2022 | Chain-of-Thought Prompting | [2201.11903](https://arxiv.org/abs/2201.11903) | 05-prompt-engineering | 🟢 Beginner |
| 2022 | Self-Consistency | [2203.11171](https://arxiv.org/abs/2203.11171) | 05-prompt-engineering | 🟡 Intermediate |
| 2022 | Training Compute-Optimal LLMs (Chinchilla) | [2203.15556](https://arxiv.org/abs/2203.15556) | 09-under-the-hood | 🟡 Intermediate |
| 2022 | Training LMs to Follow Instructions (InstructGPT) | [2203.02155](https://arxiv.org/abs/2203.02155) | 01-llm-basics | 🟡 Intermediate |
| 2022 | FlashAttention | [2205.14135](https://arxiv.org/abs/2205.14135) | 21-inference-optimization | 🔴 Advanced |
| 2022 | ReAct: Synergizing Reasoning and Acting | [2210.03629](https://arxiv.org/abs/2210.03629) | 07-agents | 🟢 Beginner |
| 2022 | Fast Inference via Speculative Decoding | [2211.17192](https://arxiv.org/abs/2211.17192) | 21-inference-optimization | 🔴 Advanced |
| 2022 | Constitutional AI | [2212.08073](https://arxiv.org/abs/2212.08073) | 18-safety-security | 🟡 Intermediate |
| 2023 | Toolformer | [2302.04761](https://arxiv.org/abs/2302.04761) | 07-agents | 🟡 Intermediate |
| 2023 | Reflexion | [2303.11366](https://arxiv.org/abs/2303.11366) | 07-agents | 🟡 Intermediate |
| 2023 | Generative Agents (memory) | [2304.03442](https://arxiv.org/abs/2304.03442) | 12-context-memory | 🟡 Intermediate |
| 2023 | QLoRA | [2305.14314](https://arxiv.org/abs/2305.14314) | 20-fine-tuning | 🟡 Intermediate |
| 2023 | Direct Preference Optimization | [2305.18290](https://arxiv.org/abs/2305.18290) | 20-fine-tuning | 🔴 Advanced |
| 2023 | Tree of Thoughts | [2305.10601](https://arxiv.org/abs/2305.10601) | 05-prompt-engineering | 🟡 Intermediate |
| 2023 | Judging LLM-as-a-Judge | [2306.05685](https://arxiv.org/abs/2306.05685) | 13-evaluation | 🟡 Intermediate |
| 2023 | Lost in the Middle | [2307.03172](https://arxiv.org/abs/2307.03172) | 11-rag | 🟡 Intermediate |
| 2023 | Efficient Memory Management with PagedAttention (vLLM) | [2309.06180](https://arxiv.org/abs/2309.06180) | 21-inference-optimization | 🔴 Advanced |
| 2023 | RAGAS | [2309.15217](https://arxiv.org/abs/2309.15217) | 13-evaluation | 🟡 Intermediate |
| 2023 | Self-RAG | [2310.11511](https://arxiv.org/abs/2310.11511) | 11-rag | 🔴 Advanced |
| 2024 | Mixtral of Experts | [2401.04088](https://arxiv.org/abs/2401.04088) | 09-under-the-hood | 🔴 Advanced |
| 2024 | DeepSeekMath (GRPO) | [2402.03300](https://arxiv.org/abs/2402.03300) | 20-fine-tuning | 🔴 Advanced |
| 2024 | From Local to Global: GraphRAG | [2404.16130](https://arxiv.org/abs/2404.16130) | 11-rag | 🔴 Advanced |
| 2025 | DeepSeek-R1 | [2501.12948](https://arxiv.org/abs/2501.12948) | 01-llm-basics | 🔴 Advanced |
| 2025 | Recursive Language Models | [2512.24601](https://arxiv.org/abs/2512.24601) | 23-frontier | 🔴 Advanced |
| 2025 | Mem0: Production-Ready AI Agents with Scalable Long-Term Memory | [2504.19413](https://arxiv.org/abs/2504.19413) | 22-knowledge-engineering | 🟡 Intermediate |

## Practice scenarios

- Call an OpenAI-compatible endpoint and read the response (03-calling-an-llm)
- Temperature near 0 vs near 1 (04-generation-parameters)
- Detecting and reducing hallucination (13-evaluation)
- Optimising a prompt (05-prompt-engineering)
- Are two texts similar? (10-vector-search)
- How tool calling works (07-agents)
- Design a RAG ingestion and query pipeline (11-rag)
- How is MCP different from REST? (08-mcp)
- Stop an agent from looping or overspending (07-agents)
- Long-term memory for an assistant (12-context-memory)
- Roll out a new model version safely (17-llmops)
- Handle 429s, timeouts and retries (03-calling-an-llm)
- Choose a vector store (10-vector-search)
- Build a knowledge base agents can read (22-knowledge-engineering)

## Radar (dated posts on named tools and ideas)

| When | Item | What | Chapter |
|---|---|---|---|
| 2026-04 | [LLM Wiki (Karpathy)](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | Pattern: LLM maintains an interlinked markdown wiki from raw sources. | 22-knowledge-engineering |
| 2026-06 | [Open Knowledge Format v0.1](https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing) | Google Cloud spec formalising the LLM Wiki as portable markdown bundles. | 22-knowledge-engineering |
| 2026 | [Graphify](https://github.com/Graphify-Labs/graphify) | Turns a project (code, docs, media) into a queryable knowledge graph for coding agents. | 22-knowledge-engineering |
| 2025 | [Mem0](https://arxiv.org/abs/2504.19413) | Open-source memory layer for agents; user, session and agent scopes. | 22-knowledge-engineering |
| 2026 | [qmd](https://github.com/tobi/qmd) | Local markdown search (BM25 + vector) with an MCP server; suggested in the LLM Wiki gist. | 10-vector-search |
| 2025-12 | [Recursive Language Models](https://arxiv.org/abs/2512.24601) | Model inspects long input with code and calls itself on parts. | 23-frontier |
| 2026 | [WebMCP](https://webmachinelearning.github.io/webmcp) | Draft W3C CG proposal: web pages expose tools to in-browser agents. | 23-frontier |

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
- Machine Learning: Linear algebra, Supervised learning (a chapter per model family), Unsupervised learning
- MLOps
- Cloud implementation guides: Azure, AWS, GCP, Databricks

### System design lessons (layer 2)
- Design a RAG system
- Design an agent platform
- Design an AI gateway with token limits
- Design an MCP gateway
- Design a support chatbot with guardrails
- Design an LLMOps pipeline (eval gate, rollout, tracing)
- Each lesson is vendor-neutral first, then has Azure, AWS and GCP variants that swap each box for the cloud's service

### Book explainers (future feature)
- One page per book: what each chapter covers, the 3 to 5 main points to capture, and links to our lessons
- Start with MLOps, machine learning and linear algebra books
- Own-words summaries only; short quotes with attribution; no copied text
