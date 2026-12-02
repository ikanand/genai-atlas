# Fact-check: chapters 07-agents and 08-mcp (built lessons)

Audited 19 built lessons: agents (7) what-an-agent-is, the-agent-loop, how-tool-calling-works, workflow-vs-agent, human-in-the-loop, multi-agent-systems, computer-use; mcp (12) what-mcp-is-and-why, host-client-and-server, mcp-vs-rest, json-rpc-2-0-messages, lifecycle-and-capability-negotiation, server-features, client-features, notifications, authorization-oauth-2-1, scaling-mcp, mcp-gateway, exposing-rest-apis-as-mcp-tools.

## Sources and revision used
- **MCP spec**: modelcontextprotocol.io is blocked from this environment, so I read the spec source (MDX) in the official `modelcontextprotocol/modelcontextprotocol` repository (raw.githubusercontent.com), which is what the site is built from.
- **Current revision: 2026-07-28** (its versioning page calls it the modern, handshake-free era; 2025-11-25 and earlier are "legacy"). Claims were checked against both **2025-11-25** (the handshake revision the lessons teach) and **2026-07-28** (changelog, versioning, subscriptions, transports, authorization, logging, roots, sampling pages). A `draft` also exists; it was not used.
- **Papers and blogs**: arXiv abstract pages (2210.03629, 2302.04761, 2503.13657, 2308.08155, 2404.07972) fetched and titles, dates and claims compared; Anthropic pages (building-effective-agents, multi-agent-research-system) and the Claude docs (computer use) fetched and quoted; MCP blog tool-annotations post fetched.
- **Not reachable**: rfc-editor.org, learn.microsoft.com, spec.openapis.org and modelcontextprotocol.io pages themselves (link reachability not tested; RFC numbers and the Azure/OpenAPI descriptions are from knowledge, marked below).

## Summary of changes (10 fixes, 9 lessons rebuilt)
1. what-an-agent-is: ReAct paper blurb "the loop behind most agents" overclaimed; reworded.
2. human-in-the-loop: "model's own confidence is not a reliable flag" softened (unsourced absolute).
3. json-rpc: MCP says request ids are string or **integer** (not any number); fixed in json and scene note.
4. lifecycle: "must end / disconnects" changed to "should disconnect" (spec says SHOULD); first-person "as I understand it / could not confirm" notes replaced with sourced text; added the `server/discover` call from the 2026-07-28 changelog.
5. server-features: first-person note replaced; defaults confirmed from the tool annotations blog.
6. client-features: two first-person notes replaced by sourced statements.
7. notifications: removed unsupported "not for the model" claims (json, step, scene); removed "(verify)" label; note now sourced and mentions Logging is deprecated in 2026-07-28.
8. scaling-mcp: "must answer 404" softened (spec mandates 404 for terminated sessions); source note now cites changelog.
9. mcp-vs-rest: source note made specific.

## agents--what-an-agent-is
| Claim | Verdict | Source or reason |
|---|---|---|
| Agent = LLM + instructions + tools in a loop; stops on final answer or limit | ok | Building effective agents: LLMs using tools in a loop, "stopping conditions (such as a maximum number of iterations)" |
| Umbrella/Paris example, "rain, 12 C", 10-turn limit | ok | Labelled example |
| Chatbot / RAG / agent comparison | ok | Definitions given inline; "RAG chapter" is a labelled forward reference |
| Paper: Building effective agents | ok | URL and claim match |
| Paper: ReAct 2210.03629 (2022) | fixed | Title, year ok. Blurb "behind most agents" overclaimed; now "interleaving reasoning steps with actions" |
| Paper: Toolformer 2302.04761 (2023) | ok | Abstract: model trained to decide which APIs to call and when |

## agents--the-agent-loop
| Claim | Verdict | Source or reason |
|---|---|---|
| Model reads whole history each turn; model only asks, your code runs the tool | ok | Provider tool-use docs; stateless API |
| No tool request ends loop; add turn limit | ok | Building effective agents (stopping conditions) |
| History grows so later turns cost more | ok | Follows from resending history |
| Order 1042, P-77 values, "3 model calls, 2 tool runs" | ok | Labelled examples, consistent with scene |
| Papers: Building effective agents, ReAct | ok | As above |

## agents--how-tool-calling-works
| Claim | Verdict | Source or reason |
|---|---|---|
| Tool definition = name, description, input schema (JSON Schema common) | ok | Claude tool-use docs; scene note says field names differ by provider |
| Model returns structured call, never executes; app runs it and returns result as message | ok | Claude tool-use docs overview |
| Parallel calls possible, not on every API | ok | Claude tool-use docs; lesson hedges |
| "Some providers also offer tools they run for you" | ok | Server tools in Claude docs, similar offerings elsewhere |
| Papers: Toolformer, ReAct, Claude tool-use docs | ok | arXiv and docs page fetched |
| Related lessons (Request anatomy, Stateless calls, Structured outputs) | ok | Exist in curriculum |

## agents--workflow-vs-agent
| Claim | Verdict | Source or reason |
|---|---|---|
| Workflow = LLMs and tools orchestrated through predefined code paths; agent = LLM dynamically directs its own process | ok | Building effective agents, near-verbatim |
| Start with the simplest solution; add complexity only when needed | ok | Same post |
| Workflows more predictable, cheaper, faster, easier to test; agents handle open-ended cases | ok | Post: agents "trade latency and cost for better task performance". Bars are labelled "tendencies, not measurements" |
| Support-email scenario and tool choices | ok | Labelled example |

## agents--human-in-the-loop
| Claim | Verdict | Source or reason |
|---|---|---|
| Agents can pause for human feedback at checkpoints or blockers | ok | Building effective agents (exact wording) |
| Ask a human to confirm consequential actions | ok | Claude computer-use docs ("Asking a human to confirm decisions that might result in meaningful real-world consequences") |
| Enforce gates in code, not only in the prompt | ok | Engineering guidance, consistent with the sources |
| "A model's own confidence is not a reliable flag" | fixed | Unsourced absolute; now "can be unreliable, prefer rules or a separate checker" |
| Frameworks offer interrupt/resume built in | ok | Common (for example LangGraph interrupts); stated generally |
| $250/$25 refund, $100 limit, times | ok | Labelled examples |

## agents--multi-agent-systems
| Claim | Verdict | Source or reason |
|---|---|---|
| Agents ~4x and multi-agent ~15x tokens of chat | ok | Anthropic multi-agent research system post: "agents typically use about 4x more tokens than chat interactions, and multi-agent systems use about 15x"; lesson says "in one company's report" |
| Poor fit when agents share the same context or have many dependencies | ok | Same post |
| MAST: 14 failure modes, 3 groups, 1600+ traces | ok | arXiv 2503.13657 abstract: 14 modes in 3 categories (system design, inter-agent misalignment, task verification), 1600+ traces, 7 frameworks |
| AutoGen 2308.08155 (2023) | ok | Abstract matches |
| Bike brief, 3 workers, "took the time of one" | ok | Labelled example |

## agents--computer-use
| Claim | Verdict | Source or reason |
|---|---|---|
| Screenshot, then click/type/key actions, loop | ok | Claude computer-use docs |
| Use dedicated VM or container with minimal privileges; avoid sensitive data; allowlist sites; human confirm | ok | Computer-use docs precautions (quoted) |
| Prompt injection from page content | ok | Computer-use docs section on prompt injection |
| Coordinates must be scaled consistently | ok | Docs show scaling of screenshots and click coordinates |
| Slower and less exact than an API | ok | Docs list latency and accuracy limitations |
| OSWorld 2404.07972 (2024) | ok | Title and abstract match |

## mcp--what-mcp-is-and-why
| Claim | Verdict | Source or reason |
|---|---|---|
| N x M vs N + M; 3x3=9, 3x4=12, 3+4=7 | ok | Arithmetic from labelled example |
| Anthropic introduced MCP in November 2024; open specification | ok | Announcement page (anthropic.com/news/model-context-protocol) |
| Dated revisions 2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25, 2026-07-28 | ok | Spec repo: all five version folders and changelogs exist |
| SDK list TypeScript, Python, Java, Go, C#, Ruby | unverified | SDK page not reachable; each is an official SDK to my knowledge. Lesson says "several languages" |
| Model still chooses the tool; MCP is the link | ok | Spec: tools are model-controlled |
| Papers incl. 2026-07-28 changelog | ok | Exists |

## mcp--host-client-and-server
| Claim | Verdict | Source or reason |
|---|---|---|
| Host creates and manages clients; each client has a 1:1 connection to one server | ok | Architecture page, both 2025-11-25 and 2026-07-28 |
| Servers cannot read the whole conversation or see into other servers | ok | Architecture design principles (both revisions) |
| Host enforces user consent | ok | Architecture page: host controls permissions and consent |
| Example servers and tools | ok | Labelled examples |

## mcp--mcp-vs-rest
| Claim | Verdict | Source or reason |
|---|---|---|
| tools/list returns names, descriptions, inputs; tools/call runs one | ok | Server tools page |
| Up to 2025-11-25 a handshake; 2026-07-28 removes it, each request carries version | ok | 2026-07-28 changelog items 2 and 3, versioning page |
| REST can have machine-readable docs but does not require them | ok | General |
| Source note wording | fixed | Now cites the changelog and versioning page |
| Papers incl. release-candidate blog | ok | Post URL reachable |

## mcp--json-rpc-2-0-messages
| Claim | Verdict | Source or reason |
|---|---|---|
| Request: jsonrpc 2.0, id, method, params | ok | Base protocol page |
| MCP requires id string or number, never null | fixed | Spec: "string or integer ID"; "MUST NOT be null". Now says integer |
| Response repeats id, result or error never both | ok | Base protocol page |
| Notification has no id, no reply | ok | Base protocol page |
| Codes -32700, -32600, -32601, -32602, -32603 | ok | JSON-RPC 2.0 standard codes, listed in MCP base page |
| Tool failures reported inside the result with isError | ok | Tools page, "Tool Execution Errors" with isError true |
| Paper link to 2025-06-18 base protocol | ok | Revision exists, stated in the description |

## mcp--lifecycle-and-capability-negotiation
| Claim | Verdict | Source or reason |
|---|---|---|
| initialize is the first interaction; carries version, capabilities, clientInfo | ok | 2025-11-25 lifecycle: "MUST be the first interaction" |
| Server repeats version if supported, else offers another; client should disconnect if it cannot use it | fixed | Spec uses SHOULD; wording changed from "must end/disconnects" |
| Then client sends notifications/initialized | ok | Lifecycle page |
| Before initialized the server should send only pings and logging | ok | Lifecycle page |
| Each side may use only negotiated capabilities | ok | Lifecycle page |
| No shutdown message; stdio: close input, wait, SIGTERM, SIGKILL | ok | Lifecycle page shutdown section; note previously said "as I understand it", now sourced |
| 2026-07-28 removes initialize and the session ID; version and capabilities in each request | ok | Changelog items 1, 2; versioning page |
| server/discover exists | fixed | Note said unconfirmed; confirmed in changelog item 3 and added |

## mcp--server-features
| Claim | Verdict | Source or reason |
|---|---|---|
| Tools model-controlled, resources application-driven, prompts user-controlled | ok | Spec tools, resources, prompts pages (those exact words) |
| tools/list, tools/call, resources/list, resources/read, resources/templates/list, prompts/list, prompts/get | ok | Server pages |
| readOnlyHint, destructiveHint; defaults not read-only, destructive, not idempotent, open world; hints are untrusted | ok | Spec tools page ("clients MUST consider tool annotations untrusted unless from trusted servers"); MCP blog Mar 2026 lists defaults |
| Source note | fixed | First-person note replaced |
| Papers (tools, resources, annotations blog) | ok | /latest links resolve to 2026-07-28 pages that still contain this; blog fetched |

## mcp--client-features
| Claim | Verdict | Source or reason |
|---|---|---|
| sampling/createMessage; user can review and deny | ok | Sampling page (human in the loop) |
| roots/list, file:// URIs, listChanged; servers SHOULD respect roots, not enforced | ok | Roots page |
| elicitation/create, accept/decline/cancel; no sensitive data via form; URL mode for that | ok | Elicitation page (MUST NOT in form mode) |
| Client declares capabilities at initialization | ok | 2025-11-25 lifecycle; scene says "during the handshake" |
| 2026-07-28 deprecates Roots, Sampling, Logging; elicitation stays | ok | Changelog "Deprecated" 1 |
| Notes saying "could not open the spec" | fixed | Replaced with source |
| Paper: client-concepts docs page | unverified | Page exists in the docs repo list but I could not read it; claims were checked against the spec pages instead |

## mcp--notifications
| Claim | Verdict | Source or reason |
|---|---|---|
| Notification has no id; list_changed needs declared listChanged; client calls tools/list again | ok | Tools page |
| progressToken in _meta; notifications/progress | ok | Progress page |
| logging capability, notifications/message with levels, logging/setLevel | ok | Logging page (8 syslog levels) |
| Logs "not for the model" | removed | Not in the spec; rewritten as "help people and tools" |
| 2026-07-28: list_changed via subscriptions/listen; progress and logs on the request stream; ping and logging/setLevel removed | ok | Changelog items 4 and 5, subscriptions page |
| Logging deprecated in 2026-07-28 | fixed | Added to note |
| "(verify)" tag and "could not open" note | fixed | Removed and sourced |

## mcp--authorization-oauth-2-1
| Claim | Verdict | Source or reason |
|---|---|---|
| MCP server is OAuth resource server; separate authorization server | ok | 2025-11-25 authorization page |
| 401 with WWW-Authenticate resource_metadata, RFC 9728 | ok | Same page |
| Authorization code + PKCE, resource parameter (RFC 8707) | ok | Same page |
| Server must validate token audience; reject others | ok | Same page ("MUST validate ... intended audience") |
| 403 for insufficient scope | ok | Same page, scope handling section |
| Authorization optional; stdio should not use it | ok | Same page |
| OAuth 2.1 still an IETF draft | ok | Spec cites draft-ietf-oauth-v2-1-13 |
| Client ID Metadata Documents preferred (SHOULD), dynamic registration MAY; DCR deprecated in 2026-07-28 | ok | 2025-11-25 page; 2026-07-28 changelog "Deprecated" 4 |
| RFC 9728 = protected resource metadata, RFC 8707 = resource indicators | ok | Titles named in the spec text; rfc-editor.org not reachable |

## mcp--scaling-mcp
| Claim | Verdict | Source or reason |
|---|---|---|
| Streamable HTTP server may assign Mcp-Session-Id at initialization; client sends it on later requests | ok | 2025-06-18 transports page, Session Management |
| Unknown or ended session gets 404; client must re-initialize | ok | Same page. Wording softened from "must answer" |
| Sticky routing and shared store as fixes; trade-offs | ok | Engineering practice; MCP transport-future blog supports |
| 2026-07-28 removes protocol sessions; any copy can answer; new Mcp-Method/Mcp-Name headers | ok | Changelog item 1 and minor change 4; streamable-http page |
| Load numbers, p95 definition | ok | Labelled example; p95 definition correct |

## mcp--mcp-gateway
| Claim | Verdict | Source or reason |
|---|---|---|
| Gateway = proxy with auth, policy, rate limit (HTTP 429), audit log, routing, merged tool list | ok | Not part of the MCP spec; lesson says so in a note |
| Do not forward the agent's token | ok | Security best practices (token passthrough forbidden) |
| Limit 60/min, log lines, roles | ok | Labelled examples |
| Papers: security best practices, MCP Registry about | ok | Both pages exist in the docs repo |
| Paper: Azure API Management MCP overview | unverified | learn.microsoft.com not reachable; presented only as "one example" |

## mcp--exposing-rest-apis-as-mcp-tools
| Claim | Verdict | Source or reason |
|---|---|---|
| OpenAPI lists operations, parameters, summaries; maps to name, description, input schema | ok | Mapping is a design pattern; MCP tool fields per tools page |
| Expose a selected few; descriptions are read by the model | ok | Anthropic "Writing effective tools for agents" (page reachable) |
| Server calls REST with its own credentials | ok | Consistent with the spec's no-token-passthrough rule |
| 3 of 6 operations | ok | Matches scene table (labelled example) |
| Papers: OpenAPI spec, Azure APIM | unverified | Sites not reachable from here |

## Teaching checks
- No term used before explanation found; later topics are only named as "covered in ...", which AGENTS rules allow (RAG chapter, Safety chapter, MCP security risks, Loop control and limits).
- Lessons already flag revision differences (2025-11-25 vs 2026-07-28); this audit confirmed the flags are correct.
- Kept as is: lifecycle, client-features and notifications describe the legacy handshake revision, with a final step on 2026-07-28. That matches the spec, since 2026-07-28 is the current revision but the handshake is still what most deployed servers speak.
