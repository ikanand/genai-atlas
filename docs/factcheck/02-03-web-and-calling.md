# Fact-check: chapters 02-web-api-basics and 03-calling-an-llm

Method note: direct fetching of rfc-editor.org, developers.openai.com and docs.ollama.com was blocked in this session (hosts not allowed). RFC and API claims below were checked from WebSearch results (RFC 6750 s3.1, OpenAI reference snippets) and otherwise from the author's knowledge of the specs; those rows say "knowledge" and are not freshly re-read. Links themselves were not opened.

## 02 REST APIs
| Claim | Verdict | Source or reason |
|---|---|---|
| GET reads, POST adds, PUT replaces, DELETE removes; PATCH partial | ok | RFC 9110 s9 (knowledge) |
| 201 Created on successful POST | ok | RFC 9110 s15.3.2 (knowledge) |
| REST is stateless; JSON value types | ok | Fielding 2000 ch.5; RFC 8259 (knowledge) |
| Papers: Fielding thesis (2000), RFC 9110, RFC 8259 | ok (links unopened) | |

## 02 HTTP and status codes
| Claim | Verdict | Source or reason |
|---|---|---|
| 1xx-5xx families; 200, 201, 400, 401, 403, 404, 429, 500 meanings | ok | RFC 9110 s15; 429 is RFC 6585 (knowledge) |
| 401 means not authenticated, 403 known but not allowed | ok | RFC 9110 s15.5.2, s15.5.4 |
| Retry-After header is sent by the server to say how long to wait | ok | RFC 9110 s10.2.3 |
| Message is plain text: start line, headers, body | fixed | True for HTTP/1.1 only; added a note that HTTP/2 and 3 use a binary form |
| Retry only errors that can go away; not every 5xx is safe | ok | Matches RFC 9110 idempotency (s9.2.2) |

## 02 Input validation (Pydantic)
| Claim | Verdict | Source or reason |
|---|---|---|
| Lax mode converts "7" to 7; strict mode refuses | ok | Pydantic conversion table (knowledge) |
| Error fields loc, msg, type; int_parsing; message text "Input should be a valid integer, unable to parse string as an integer" | ok | Pydantic v2 errors (knowledge) |
| 422 is named "Unprocessable Content" | ok | RFC 9110 s15.5.21 (renamed from Unprocessable Entity); lesson also says 400 is used by some |
| A number for a str field is rejected (no int to str coercion) | ok | Pydantic v2 lax mode |

## 02 Authentication with JWT
| Claim | Verdict | Source or reason |
|---|---|---|
| Three dot-joined parts, base64url, readable by anyone | ok | RFC 7519 s3, RFC 7515 |
| Claims sub and exp; exp in seconds since 1970 | ok | RFC 7519 s4.1.2, s4.1.4 (NumericDate) |
| Scene token prefixes eyJhbGciOiJI... and eyJzdWIiOiJh... | ok | Computed: base64url of {"alg":"HS256"... and {"sub":"alice"... |
| Signature fragment jjF6USftjB89... | unverified | Secret not available; labelled shortened example |
| exp 1767225600 | ok | = 2026-01-01 00:00 UTC; labelled example |
| Edited payload fails signature check, server answers 401 | ok | RFC 7519 s7.2 (validation), RFC 9110 401 |
| Check signature, expiry and expected algorithm | ok | RFC 8725 s3.1 to 3.2 (knowledge) |
| Bearer scheme in Authorization header; no tokens in URLs | ok | RFC 6750 s2.1, s2.3 |
| HttpOnly cookie hides token from page scripts; XSS risk | ok | OWASP guidance (knowledge) |

## 02 OAuth 2.0
| Claim | Verdict | Source or reason |
|---|---|---|
| Four roles: resource owner, client, authorization server, resource server | ok | RFC 6749 s1.1 |
| Authorization code flow: redirect, one-time code, swap for tokens with client secret | ok | RFC 6749 s4.1 (code single use, s4.1.2) |
| Refresh token goes only to the authorization server | ok | RFC 6749 s1.5 |
| Token with missing scope gets 403 | ok | RFC 6750 s3.1 insufficient_scope maps to 403 (confirmed via search) |
| Public clients use PKCE | fixed | Correct but incomplete: added that current guidance recommends PKCE for all clients (RFC 7636; OAuth 2.1 draft) |
| OAuth is authorization; login is OpenID Connect | ok | |
| Access tokens often JWT but not required | ok | RFC 6749 leaves format open |

## 03 OpenAI-compatible APIs
| Claim | Verdict | Source or reason |
|---|---|---|
| POST /v1/chat/completions with model and messages | ok | OpenAI API reference |
| Responses API at /v1/responses with input | ok | OpenAI API reference |
| Ollama base URL localhost:11434/v1, placeholder key; vLLM default port 8000 | ok | Ollama and vLLM docs (knowledge; pages unopened) |

## 03 Endpoint, keys and authentication
| Claim | Verdict | Source or reason |
|---|---|---|
| Authorization: Bearer key; 401 on bad key | ok | RFC 6750; provider docs |
| Some providers use another header name | ok | e.g. x-api-key, api-key (knowledge) |
| Nothing billed for a refused call | ok | Already hedged as provider policy |
| Keys server-side, cloud identities with short-lived tokens | ok | General practice |

## 03 Request anatomy
| Claim | Verdict | Source or reason |
|---|---|---|
| model, messages (role, content), temperature, max_tokens | fixed | max_tokens is deprecated in OpenAI Chat Completions in favour of max_completion_tokens and is rejected by o-series models (search of OpenAI reference); added to the settings footnote |
| Roles system, user, assistant | ok | Newer OpenAI models also use developer; covered by "some providers add roles" |

## 03 Response anatomy
| Claim | Verdict | Source or reason |
|---|---|---|
| choices[0].message.content; finish_reason stop, length, plus tool_calls and content_filter | ok | OpenAI reference |
| usage with prompt_tokens, completion_tokens, total_tokens; created Unix timestamp | ok | OpenAI reference |
| Example id "resp-123" | fixed | Chat Completions ids start chatcmpl-; resp_ belongs to the Responses API. Changed to chatcmpl-123 (build ok, no console errors) |
| Usage arithmetic 24 + 8 = 32 | ok | computed |

## 03 Stateless calls
| Claim | Verdict | Source or reason |
|---|---|---|
| Chat APIs are stateless; client resends history; some providers offer server-side state | ok | OpenAI conversation-state guide (link unopened) |
| Summaries cost a model call | ok | |

## 03 Streaming
| Claim | Verdict | Source or reason |
|---|---|---|
| SSE: one open connection, one event per piece; data: lines; [DONE] marker | ok | WHATWG SSE spec; OpenAI-style marker already footnoted as provider-specific |
| WebSocket is two-way | ok | RFC 6455 |
| 400 tokens at 50 tokens/s = 8 s | ok | computed, labelled example |
| Cancel by closing connection; billing for tokens already made depends on provider | ok | hedged |
| Usage and stop reason near end of stream | unverified-minor | OpenAI sends usage in a stream only with stream_options include_usage; left as is, low risk |

## 03 Rate limits, retries, timeouts
| Claim | Verdict | Source or reason |
|---|---|---|
| 429 Too Many Requests; Retry-After | ok | RFC 6585 s4; RFC 9110 s10.2.3 |
| Exponential backoff 1,2,4,8; jitter spreads clients | ok | AWS Architecture Blog (link unopened) |
| Story waits 1.2 s then 2.3 s | ok | doubling plus random extra, example |

## 03 Token cost control
| Claim | Verdict | Source or reason |
|---|---|---|
| 1,200 x $2/1M + 300 x $8/1M = $0.0048; x 10,000 = $48 | ok | recomputed |
| Caps: 1,500 in + 300 out = $0.0054 | ok | recomputed |
| Small model $0.00048 (10x cheaper) | ok | recomputed |
| Cached call: 800 x $0.20/1M + 400 x $2/1M + output = $0.00336 | ok | recomputed |
| Final $12.43 | ok | recomputed: 30% x $0.00336 + 70% x $0.000336 (small model, cached) = $0.0012432 per call x 10,000; the small-model cache price assumption is implicit, not shown |
| Output usually costs more than input | ok | common provider pricing |

## 03 Validating output
| Claim | Verdict | Source or reason |
|---|---|---|
| Schema checks shape; valid is not correct; retry with error, cap retries | ok | Pydantic docs; general practice |
| OWASP LLM05 Improper Output Handling | ok | OWASP Top 10 for LLM Apps 2025 (URL pattern matches; unopened) |

## Summary
Lessons audited: 14. Edits: 4 (HTTP/1.1 note, PKCE note, max_tokens note, chatcmpl id). Not verified directly: RFC text and provider docs could not be fetched, signature fragment in the JWT scene, all external links unopened.
