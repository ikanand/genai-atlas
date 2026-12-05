# Fact-check: chapter 14-backend-for-ai (12 built lessons)

Lessons: async-and-await, sql-vs-nosql, database-indexing, transactions-and-acid, caching-with-redis, message-queues, background-jobs, rate-limiting, idempotency-keys, file-uploads-to-object-storage, pagination, application-logging-and-metrics.

## Sources and what was reachable
- Direct fetch (curl, WebFetch) of every external host failed (not resolvable from this session: rfc-editor.org, datatracker.ietf.org, docs.stripe.com, etc.). Only WebSearch worked, and it returns summaries and snippets, not full pages.
- Confirmed through WebSearch: RFC 9110 section numbers (15.3.3, 9.2.2, 10.2.3); IETF Idempotency-Key draft is still an active Internet-Draft (draft-ietf-httpapi-idempotency-key-header, revision 09, no RFC number); Stripe keys are kept at least 24 hours and may then be pruned; S3 multipart parts are 5 MiB to 5 GiB with up to 10,000 parts and each part needs its own presigned URL; presigned URLs are checked for expiry at request time; SQS DLQ uses a redrive policy with maxReceiveCount; Kafka defaults to at-least-once (from Confluent's page, not Apache's); Use The Index, Luke page covers offset versus seek (keyset) paging; DDIA chapter 11 is "Stream Processing".
- Not independently confirmed (page content not retrievable; relied on my own knowledge of these stable docs): exact URLs and wording of the PostgreSQL, Redis, MongoDB, Python, OWASP, 12factor, Google SRE book and RFC 6585 pages; the `#semantics` anchor on the Apache Kafka page (search only found Confluent's copy); that DDIA chapter 11 discusses acknowledgements and redelivery (the dead-letter claim was removed because I could not support it); that SRE book chapter 6 contains "symptoms versus causes".
- All invented examples (Ana, acme, 300 MB file, 500 uploads, 2 s call, etc.) are labelled as examples in each lesson. Arithmetic was recomputed and is correct: 100 x 300 MB = 30 GB; 10,000 x 2 KB = 20 MB; 500 uploads over 10 s = 50/s, queue peaks at 500 - 2x5x10 = 400 and empties at 50 s, 3 consumers 500/15 = 33 s; token bucket 10 + 6 refills/min = about 20 per minute; 100 calls x $0.01 = $1.00 and 1 call = $0.01; alert rule 5% for 3 min fires at 14:04 in the plotted series; 46 s latency matches 14:02:01 to 14:02:47.

## Summary of changes (12 fixes across 8 lessons, all rebuilt)
1. async: "forgetting await gives a pending task" is wrong (Python gives a coroutine object, JavaScript a promise). Fixed in scene, narration and json.
2. async: "JavaScript uses the same two keywords" (async def is Python only). Softened.
3. async: removed forward references to Rate limiting and "later lessons".
4. sql-vs-nosql: removed forward references to Caching with Redis and Transactions and ACID.
5. database-indexing: vector search is an earlier chapter, not "later lessons". Fixed.
6. transactions: "isolation makes transactions behave as if one after another" is only true at the strictest level. Corrected.
7. caching: removed forward reference to a later chapter's lesson and the unexplained term "rate limit counters".
8. message-queues: removed forward references to Idempotency keys and Rate limiting; clarified "one embedding worker does 5/s" (was "the embedding service", which conflicted with 2 consumers x 5/s); removed unsupported "dead-letter handling" from the DDIA blurb.
9. background-jobs: removed forward reference to Idempotency keys; softened the DDIA blurb.
10. logging: "sends a page" would confuse after the Pagination lesson. Reworded. Also "provider timing out three times" did not match the one timeout line shown. Fixed.

## Per-lesson claims

### async-and-await
| Claim | Verdict | Source or reason |
|---|---|---|
| LLM calls are mostly waiting; event loop parks a task at await and runs another | ok | Python asyncio docs (event loop, coroutines), not fetched, standard behaviour |
| 3 users x 2 s: user 3 waits 4 s; concurrent total 2 s, sequential 6 s | ok | computed from the labelled example |
| asyncio.gather / Promise.all | ok | Python and MDN, standard |
| Forgetting await gives a pending task | fixed | coroutine (Python) or promise (JS) |
| JavaScript uses the same two keywords | fixed | JS has async and await, not async def |
| Blocking call freezes loop; unbounded concurrency hits rate limits | ok | asyncio docs, general knowledge |
| Cited Python docs pages | unverified | URLs not fetched; pages exist as of my knowledge |

### sql-vs-nosql
| Claim | Verdict | Source or reason |
|---|---|---|
| Relational stores facts once, joins by shared value; schema is fixed columns | ok | PostgreSQL tutorial (not fetched), standard |
| Document stores need no fixed schema; key-value fast by key, poor at lookups by value | ok | MongoDB and Redis docs (not fetched), standard |
| Relational typically scale up, many NoSQL scale out and may have briefly differing copies | ok | stated as a tendency with a caveat in the lesson |
| Forward references to later lessons | fixed | removed |
| Cited docs | unverified | URLs not fetched |

### database-indexing
| Claim | Verdict | Source or reason |
|---|---|---|
| Full scan vs B-tree index; 3 to 4 levels cover millions of rows | ok | PostgreSQL indexes docs (not fetched); fan-out of hundreds is standard and labelled example |
| Composite index: first column leads, second alone is weak | ok | PostgreSQL multicolumn docs (not fetched), labelled DB-specific |
| Every index adds writes and disk; low-variety column index rarely helps | ok | standard |
| "covered in later lessons on vector search" | fixed | vector search is an earlier chapter |
| 1,000,000 rows, 4 writes, 4 nodes | ok | labelled example |

### transactions-and-acid
| Claim | Verdict | Source or reason |
|---|---|---|
| Atomicity, consistency, isolation, durability definitions | ok | PostgreSQL transactions docs (not fetched), standard |
| Durability via a log written to disk before confirming | ok | write-ahead log, standard |
| Isolation = behave as if one after another | fixed | only the strictest level; narration now says so |
| Lost update example (both read 100, write 90) | ok | classic anomaly, illustrative; real engines at default levels may avoid it with locking, the lesson already says levels differ |
| Do not hold transactions open across slow calls | ok | standard guidance |

### caching-with-redis
| Claim | Verdict | Source or reason |
|---|---|---|
| Cache-aside, hit and miss | ok | standard pattern |
| SET key value EX 3600; GET | ok | Redis command syntax |
| TTL expiry; eviction by rule, LRU one common choice, configurable | ok | Redis eviction docs (search confirmed maxmemory-policy selects the policy). The lesson does not claim a default |
| 100 x $0.01 = $1.00; 99 hits | ok | computed, labelled example |
| Forward reference and unexplained "rate limit counters" | fixed | reworded |

### message-queues
| Claim | Verdict | Source or reason |
|---|---|---|
| At-least-once: crash before ack leads to redelivery, duplicates possible | ok | Kafka default at-least-once confirmed via Confluent page; SQS visibility timeout behaviour standard |
| Dead-letter queue after N failed tries | ok | SQS maxReceiveCount confirmed via search |
| 500 in 10 s; 2 consumers at 5/s; peak 400 at 10 s, empty at 50 s; 3 consumers 33 s | ok | recomputed |
| "embedding service can only do 5 per second" | fixed | now one worker, consistent with scaling consumers |
| DDIA blurb mentioned dead-letter handling | fixed | removed, could not support |
| Forward references to Idempotency keys and Rate limiting | fixed | removed |
| Kafka documentation `#semantics` URL | unverified | only Confluent's equivalent page reached |

### background-jobs
| Claim | Verdict | Source or reason |
|---|---|---|
| 202 Accepted means accepted but not finished | ok | RFC 9110 section 15.3.3 (section number confirmed by search) |
| Job states, polling, callbacks; retry with growing waits plus jitter; fail permanent errors fast | ok | standard practice |
| 90 s job, 30 s proxy limit, 0.2 s response | ok | labelled examples |
| DDIA chapter 11 blurb | fixed | softened to brokers, acknowledgements, redelivery |
| Forward reference to Idempotency keys | fixed | reworded |

### rate-limiting
| Claim | Verdict | Source or reason |
|---|---|---|
| Fixed window allows boundary burst (10 at 0:59, 10 at 1:01) | ok | standard |
| Token bucket 10 tokens, 1 per 6 s: 10 burst, about 20 in a minute | ok | recomputed |
| 429 Too Many Requests defined in RFC 6585 | ok | RFC 6585 (from knowledge, page not fetched) |
| Retry-After header, seconds or date; RFC 9110 section 10.2.3 | ok | section number confirmed by search |
| Per-server counters are approximate; shared store such as Redis | ok | standard; Redis lesson comes earlier |
| 120 capacity, acme 200, others 40 | ok | labelled example |

### idempotency-keys
| Claim | Verdict | Source or reason |
|---|---|---|
| Client cannot tell lost request from lost response | ok | standard distributed-systems point |
| Idempotent = doing it twice has the effect of once; RFC 9110 section 9.2.2 | ok | section number confirmed by search |
| Stripe-style client-sent key, stored result returned, same key with different body rejected | ok | Stripe docs via search: same key and same parameters, keys kept at least 24 hours then prunable |
| "expire, for example after 24 hours (example)" | ok | consistent with Stripe's minimum |
| IETF draft, still in progress | ok | search shows active Internet-Draft revision 09, no RFC |
| Header name Idempotency-Key common, not universal | ok | draft and Stripe use it |

### file-uploads-to-object-storage
| Claim | Verdict | Source or reason |
|---|---|---|
| Pre-signed URL: one object, time-limited, checked by storage; bearer link | ok | S3 docs via search: expiry checked at request time |
| Multipart: parts uploaded in parallel, storage joins them, failed part resent | ok | S3 limits (5 MiB to 5 GiB parts, 10,000 parts) confirmed; "only the failed part is retried" is standard S3 behaviour, not stated outright in the snippets I saw |
| Each part needs its own signed URL in S3 | unverified in lesson | the lesson does not claim otherwise; the narration is a simplification |
| Check type by content, size limit, quarantine and scan | ok | OWASP cheat sheet (not fetched), standard |
| 100 x 300 MB = 30 GB; 100 MB resend | ok | computed |

### pagination
| Claim | Verdict | Source or reason |
|---|---|---|
| Offset repeats or skips rows when data changes; deep offsets slow | ok | Use The Index, Luke (search confirmed both points) |
| Cursor (keyset or seek) is fast on any page with an index | ok | same |
| Unique tie-breaker needed in ORDER BY | ok | PostgreSQL LIMIT/OFFSET docs (not fetched) say results are unpredictable without it |
| Deep search paging costly, engines may cap depth | ok | general knowledge (for example Elasticsearch from+size); lesson says it depends on the engine |
| 10,000 x 2 KB = 20 MB; 20 docs = 40 KB | ok | computed |

### application-logging-and-metrics
| Claim | Verdict | Source or reason |
|---|---|---|
| Structured logs, levels, request ids, redact secrets | ok | 12factor XI (logs as event streams), not fetched |
| p95 definition; counters, gauges | ok | standard; SRE book chapter 6 (not fetched) |
| Alert at 5% for 3 min fires 14:04 on the plotted series | ok | recomputed |
| "timing out three times" | fixed | scene shows one timeout line; reworded |
| "sends a page" | fixed | clashes with the Pagination lesson's meaning of page |
| SRE book "symptoms beat causes" | unverified | I know the chapter has this section; page not fetched |

## Not verified
All external pages above marked "not fetched" could not be opened; claims about them rest on search snippets or my prior knowledge. Visual re-check: `check_lesson.mjs` ran with no console errors but reported 0 steps and `.shots` is shared with other agents, so I could not inspect fresh screenshots; the scene text changes were same length or shorter.
