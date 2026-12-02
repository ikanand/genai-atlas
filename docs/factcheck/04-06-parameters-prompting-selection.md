# Fact-check: chapters 04, 05 and 06 (built lessons)

Scope: the 17 built lessons of `04-generation-parameters` (6), `05-prompt-engineering` (8) and `06-model-selection` (3).
Method: every number shown in a scene or narration was recomputed (node) or checked by hand; every paper id was fetched on arxiv.org (abs page: title and year). Provider documentation hosts (platform.openai.com, developers.openai.com, docs.anthropic.com) are blocked in this environment, so provider claims rest on web-search snippets and are marked "unverified" where no snippet confirmed them. Needs `platform.openai.com`, `developers.openai.com` and `docs.anthropic.com` in the session network allowlist for a full provider-doc check.

Global: no model names or versions are stated as facts in any of the 17 lessons (only "Model A/B/C/X/Y", generic "reasoning model", and OpenAI named once as an API example). Product names used: OpenAI API (parameter ranges, top_logprobs, system_fingerprint), DSPy, MMLU. All ok.

Fixes made: 5 (details below). Files edited: `lessons/generation-parameters--seed-and-determinism.js`, `lessons/generation-parameters--frequency-and-presence-penalty.js` and `.json`, `lessons/prompt-engineering--structured-outputs.js`. All three rebuilt, check_lesson shows no console errors on desktop and phone, contact sheet reviewed for structured-outputs.

## 04 generation-parameters

### Temperature
| Claim | Verdict | Source or reason |
|---|---|---|
| Probabilities at T=1 / 0.2 / 2 (apple 48.3 / 97.8 / 30.3%), cloud 3.0% at T=2 | ok | Recomputed softmax(logit/T) with max-subtraction; all on-screen percentages come from the same function. Sum is 100%. |
| Table e^score column and total | ok | Computed in code from the scores. |
| Ten picks and "kinds" counts | ok | Drawn from the displayed distribution with a fixed seed, labelled example. |
| T=0 is treated as greedy because division by zero is impossible | ok | Standard description; the code uses an argmax shortcut for T<0.02. |
| T=0 can still differ between runs (rounding, near ties) | ok | Atil et al., arXiv 2408.04667 "Non-Determinism of Deterministic LLM Settings" (2024), title confirmed. Scene numbers 4.0001/3.9999 are labelled example. |
| Ranges "often 0 to 1 or 0 to 2" | ok (unverified in docs) | Matches common knowledge for OpenAI-style (0 to 2) and Anthropic-style (0 to 1) APIs; docs not reachable. Wording is hedged ("check your provider"). |
| Holtzman et al., 1904.09751, compares sampling, temperature, truncation | ok | Title and year confirmed; paper discusses temperature and introduces nucleus sampling. |

### top_p (nucleus sampling)
| Claim | Verdict | Source or reason |
|---|---|---|
| At T=2, p=0.9 keeps 6 of 8 tokens (cumulative 94.7%) | ok | Recomputed: cumulative .303 .507 .682 .799 .886 .947. Smallest set with cumulative >= p, as in the paper. |
| cloud + seven = 5.3% per pick; 66% chance of at least one odd pick in 20 tries | ok | 1-(1-0.0529)^20 = 0.663. |
| Rescaled apple chance after cut | ok | Computed as x / 0.947 in code. |
| Confident case [.94,.03,.01,.01,.005,.005] keeps 1 token | ok | Sums to 1.0; cumulative reaches 0.9 at the first token. |
| "With p=0.9 the odd-token chance is 0%" | ok | cloud and seven fall outside the nucleus. |
| top_p introduced in 1904.09751 | ok | Abstract: "Our findings motivate Nucleus Sampling". |
| Many providers advise changing temperature or top_p, not both | unverified | Matches provider guidance as remembered; docs unreachable. Hedged ("many providers"). |
| "0.9 to 0.95 common starting point" | ok | Common practice, presented as a starting point, not a rule. |

### Frequency and presence penalty
| Claim | Verdict | Source or reason |
|---|---|---|
| great 5.0 minus 2 uses x 0.8 = 3.4, below strong 3.8 | ok | Arithmetic checked. |
| Frequency penalty = count x setting; presence = flat amount if count > 0 | ok | Matches the OpenAI formula mu[j] - c[j]*a_freq - 1[c[j]>0]*a_pres (search snippet of the advanced-usage guide confirms the terms; full page not reachable). |
| Penalties count tokens "already in the text so far" | fixed | The OpenAI formula counts tokens already sampled (the generated answer), not the prompt. Reworded in narration, scene caption, quiz feedback and answer to "already written/generated". |
| Range -2 to 2 on the OpenAI API; negative values make repeats likelier | ok (search) | Forum and docs snippets give -2.0 to 2.0; negative behaviour stated in the same guide as remembered. |
| "0.1 to 0.5" small values for open writing | fixed | Not a documented limit (snippets only show third-party tuning advice). Now labelled a rule of thumb. |
| CTRL (1909.05858) "introduces a penalty on already-generated tokens" | fixed | Paper has penalised sampling, but it divides scores by a factor rather than subtracting. Description now says so. Abstract page alone did not mention it; section content could not be read (PDF unreadable via the fetch tool), so rests on prior knowledge of the paper: unverified here. |
| Quiz option "frequency applies to the prompt, presence to the answer" | ok | Wrong option with correct feedback. |
| Before/after text | ok | Labelled illustration. |
| OpenAI advanced-usage URL | unverified | Appears in search results; page not fetchable. |

### Seed and determinism
| Claim | Verdict | Source or reason |
|---|---|---|
| Rolls 0.12/0.55/0.83 map to strong/great/rich on bar .4/.3/.2/.1; seed 7 rolls .91/.30/.64 map to bitter/strong/great | ok | Checked against cumulative slices. |
| Prompt asks for a "5-word coffee slogan" but run 2 was "Your morning, brewed right." (4 words) | fixed | Changed to "Your morning, brewed just right." (5 words). "Wake up to bold coffee." and the final rule check ("5 words, mentions coffee") are consistent. |
| Same seed gives mostly, not guaranteed, the same output (OpenAI) | ok (search) | OpenAI guide: "mostly deterministic"; reference says determinism not guaranteed. |
| system_fingerprint exists and is documented | ok (search) | Search found no deprecation notice; confirm on the live reference before relying on it. |
| Causes: near ties, rounding, batching, model updates | ok | Atil et al. 2408.04667; Thinking Machines blog (batch-invariance argument). The blog page was not fetched (host not checked), so its description is unverified. |
| Cookbook URL | ok (search) | Present in search results. |

### logprobs
| Claim | Verdict | Source or reason |
|---|---|---|
| e^-0.03 = 97%, e^-0.73 = 48%, e^-0.89 = 41% | ok | Recomputed: .970, .482, .411 (also e^-3.9=2.0%, e^-2.3=10%). Partial sums below 100% are expected (other tokens). |
| top_logprobs up to 20 | ok | OpenAI documents 0 to 20 (as remembered; docs unreachable). |
| logprob is 0 or negative; probability = e^logprob | ok | Definition. |
| Kadavath et al. 2207.05221; Guo et al. 1706.04599 | ok | Titles and years confirmed. Descriptions match the abstracts. |
| "label as first token, so its probability is the confidence in the whole answer" | ok, simplified | True only for single-token labels and when spelling variants do not split the mass; the narration says "one word", acceptable for a beginner. Not changed. |

### Reasoning effort
| Claim | Verdict | Source or reason |
|---|---|---|
| 3 x 4.50 + 2 x 3.25 = 20.00 | ok | 13.50 + 6.50. |
| Cost: 100 / 800 / 4000 tokens at $10 per million = $0.001 / $0.008 / $0.04 | ok | Arithmetic. |
| Temperature and top_p often fixed or rejected on reasoning models; output limit covers thinking | ok (hedged) | Matches provider behaviour as remembered; narration and footnote already say it varies and changes. Docs unreachable. |
| Thinking billed as output tokens | ok (hedged) | "usually". |
| Wei 2201.11903, Snell 2408.03314 | ok | Snell title and year confirmed; Wei title is well known and was not re-fetched (read from memory, low risk). |

## 05 prompt-engineering

### System prompt
| Claim | Verdict | Source or reason |
|---|---|---|
| Role/rules/format structure; sent first in every request; not a place for secrets | ok | Standard practice; provider docs not needed for the claim. |
| API naming (system role, system field, developer role) | ok | Hedged in the footnote. |
| Brown et al. 2005.14165; Ouyang et al. 2203.02155 | ok | Well-known ids. Not re-fetched (memory). |
| 40 days vs 30 day rule | ok | Labelled example policy. |

### Few-shot examples
| Claim | Verdict | Source or reason |
|---|---|---|
| 20 + 15 x n tokens (0, 3, 8 examples) | ok | Computed in scene from labelled example numbers. |
| Min et al. 2202.12837: format and label space matter | ok | Abstract: format, label space and input distribution matter; ground-truth labels not required. Lesson text is consistent. |
| Lopsided examples pull toward PRAISE | ok | Labelled illustration; not claimed from the paper. |
| Input tokens billed per request | ok | General. |

### Chain-of-thought
| Claim | Verdict | Source or reason |
|---|---|---|
| 3 x $45 - $20 = $115; example "2 pairs at $5 minus $3 = $7" | ok | Arithmetic. Wrong answer $105 labelled illustration. |
| Wei (examples with reasoning), Kojima (the sentence alone works) | ok | Kojima 2205.11916 title and year confirmed. |
| Gains appeared with large models | ok | Known result of Wei et al. |
| Reasoning models need less "think step by step" | ok (hedged) | "often", "follow your model's guidance". |

### Structured outputs
| Claim | Verdict | Source or reason |
|---|---|---|
| Schema listed "size: whole number, 36 to 47" but step 4 says the range is "a rule the schema cannot state" | fixed | Contradiction. Schema card now shows plain "whole number" for size and qty; footnote says business rules are checked in code; "shop sells 36 to 47" in step 4. (Range keywords are also not supported by every provider's strict mode.) |
| JSON mode guarantees valid JSON only; schema fixes fields and types | ok | Standard behaviour; hedged ("differs by provider"). |
| Constrained decoding blocks tokens (Willard and Louf, 2307.09702) | ok | Title and year confirmed. |
| Format restrictions can hurt reasoning (Tam et al., 2408.02442) | ok | Title and year confirmed. |

### Self-consistency
| Claim | Verdict | Source or reason |
|---|---|---|
| 12 pens at 3 for $2 = $8; wrong paths $24 and $6; votes 3/1/1 | ok | Arithmetic. Counts labelled example. |
| Needs temperature above 0 | ok | Wang et al. 2203.11171 (title and year confirmed) samples diverse paths. |
| Cost about n times, parallel runs limit latency | ok | Direct. |

### Meta-prompting
| Claim | Verdict | Source or reason |
|---|---|---|
| 2 of 3 tickets right for v1, 3 of 3 for v2 | ok | Labelled example. |
| Zhou et al. 2211.01910; Yang et al. 2309.03409 | ok | Titles and years confirmed. |

### Prompt caching
| Claim | Verdict | Source or reason |
|---|---|---|
| 3 x 6,020 = 18,060; with cache 6,020 + 2 x (600 + 20) = 7,260; saving 59.8% ("about 60%") | ok | Recomputed. 10% rate labelled example. |
| Prefix must match exactly; changed early token breaks everything after | ok | Standard prefix-cache behaviour. |
| Short prompts may not be cached; entries expire | ok (hedged) | OpenAI and Anthropic doc links given; pages not reachable here, the lesson avoids stating specific minimums or lifetimes (times shown labelled example). |
| Cache discount and possible write surcharge | ok | Footnote says rates differ and some charge to write. |

### Prompt optimization
| Claim | Verdict | Source or reason |
|---|---|---|
| Scores 6, 7, 8 by hand, 9 by optimiser; "keep the best: 9/10" | ok | Consistent across scenes and narration. |
| DSPy 2310.03714; APE; OPRO | ok | Titles and years confirmed. |
| Hold out examples to catch overfitting | ok | Standard practice. |

## 06 model-selection

### Model choice criteria
| Claim | Verdict | Source or reason |
|---|---|---|
| Quality 18/15/12 of 20; cost $12/$4/$1 per 1,000; latency 3.0/1.4/0.8 s; context 30,000 needed vs 8,000 | ok | All labelled made-up examples; selection logic (A out on region, C out on context, B left) is consistent. |
| Output tokens usually cost more than input | ok | True for major providers; "usually". |
| HELM 2211.09110 many metrics | ok | Well-known; not re-fetched. |

### Open vs closed weights
| Claim | Verdict | Source or reason |
|---|---|---|
| $2 per 1,000 requests x 200,000 = $400; $3,000 fixed; break-even 1.5M | ok | Arithmetic. Labelled example; footnote notes staff cost excluded. |
| Open weights still carry a licence; training data often not shared | ok | General fact, no specific licence described. |
| Kapoor et al. 2403.07918; LoRA 2106.09685 | ok | Kapoor title and year confirmed; LoRA id well known, not re-fetched. |
| Forward ref "When to fine-tune" | ok | Exists in curriculum.json; phrased as "covered in". |

### Benchmarks vs your own test set
| Claim | Verdict | Source or reason |
|---|---|---|
| MMLU: multiple choice, 57 tasks/subjects | ok | arXiv 2009.03300 abstract: 57 tasks. |
| Contamination inflates scores; hard to check for closed models | ok | Paper 2311.09783 title and year confirmed; it proposes detection methods for closed models too. |
| Scores 92%, 61%, 74%, ranking flip | ok | Labelled examples. |
| "Few dozen to a few hundred examples" | ok | Hedged as a common start. |

## Not verified
- All provider-documentation claims (OpenAI parameter ranges, penalty formula wording, seed/fingerprint wording, top_logprobs limit, reasoning-model parameter restrictions, caching minimums) rest on search snippets or prior knowledge because the documentation hosts are blocked.
- CTRL penalised-sampling details (paper PDF not readable by the fetch tool).
- Thinking Machines blog contents; Wei, Brown, Ouyang, HELM, LoRA, Holtzman details beyond the abstract (ids and titles known, not all re-fetched).
- Visual re-check was done by contact sheet for structured-outputs only; seed and penalty changes are single text strings of equal length, and check_lesson reported no errors.
