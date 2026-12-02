# Fact-check: 01-llm-basics (11 lessons)

Method: every claim in narration, quiz, reference cards and scene labels was read. All 25 cited arXiv ids were resolved on arxiv.org/abs and the titles match the citations. The arXiv API and help.openai.com were blocked by the proxy, so the OpenAI token article and some body-text numbers rest on prior knowledge and are marked "unverified (known)". Arithmetic was recomputed.

## What an LLM is
| Claim | Verdict | Source / reason |
|---|---|---|
| Llama 3: up to 405B parameters | ok | arXiv 2407.21783 abstract |
| Llama 3: 15 trillion training tokens | unverified (known) | Stated in the paper body (section 3.1); abstract not fetched with that number |
| Published models range from about 1B to over 400B | ok | Llama 3.2 1B up to Llama 3.1 405B |
| Base model continues text; chat model is a base model trained further | ok | Ouyang et al. 2203.02155 |
| 7B is an example size | ok | Labelled example |
| Papers (GPT-3, InstructGPT, Llama 3) | ok | Titles resolved |

## How an LLM generates text
| Claim | Verdict | Source / reason |
|---|---|---|
| Vocabulary "about 100,000" tokens | fixed | Real vocabularies range roughly 32k to 256k; now "often around 100,000" (narration and scene) |
| Scores are probabilities summing to 100% | ok | Softmax output; example numbers labelled |
| Greedy vs sampling; end token; max-length cut-off | ok | Standard decoding; Holtzman 1904.09751 |
| Example round-by-round tokens | ok | Labelled examples |

## Token
| Claim | Verdict | Source / reason |
|---|---|---|
| 1 token is about 4 characters or 3/4 of a word; 100 tokens is about 75 words (English) | unverified (known) | OpenAI help article rule of thumb; page unreachable here |
| Vocabulary "about 100,000 rows" | fixed | Now "often around 100,000" in narration and scene |
| "Pieces can be combined into any word, nothing left out" | fixed | True only for byte-level BPE; softened to "almost any word" |
| 7 tokens in the example sentence, IDs | ok | Count checked (un, believ, ably + 4 words); IDs labelled examples |
| $1 / $4 per million tokens; 2,000 in + 500 out = $0.004 | ok | 0.002 + 0.002; labelled as example rates |
| Output tokens usually cost more than input | ok | Common across providers |
| Other languages and code need more tokens | ok | Petrov et al. 2305.15425 |

## Context window
| Claim | Verdict | Source / reason |
|---|---|---|
| GPT-3 window 2,048 tokens (early models about 2,000) | ok | 2005.14165 |
| Many models about 128,000; some over a million | ok | Rounded, flagged as changing quickly |
| 2,048 tokens = 1,500 words, 128k = 96k words | ok | Uses 0.75 words/token |
| Cost cards: 1,000 / 100,000 / 5,000,000 tokens at $1 per million = $0.001 / $0.10 / $5 | ok | Arithmetic checked |
| Lost in the middle (U shape) | ok | Liu et al. 2307.03172; scene bars labelled illustrative |
| 7,800 of 8,000 leaves 200 for the answer | ok | Arithmetic |
| Prompt must be read before answering, so slower | ok | Prefill latency |

## Knowledge cutoff
| Claim | Verdict | Source / reason |
|---|---|---|
| Cutoff is when training data ends; models stay in use long after | ok | General; providers publish dates |
| Model does not know today's date unless told | ok | |
| RAG and tool calls fix stale facts | ok | 2005.11401, 2302.04761 |
| Foolib 4.2 vs 4.5 | ok | Labelled invented |

## Hallucination
| Claim | Verdict | Source / reason |
|---|---|---|
| Definition; factuality vs faithfulness kinds | ok | Survey 2311.05232 |
| Cause: plausible next-token text, no fact check | ok | Standard explanation |
| Asking three times and comparing is a warning sign; agreement is only a hint | ok | Common detection heuristic, hedged in the text |
| Grounding, allow "not found", citations, checks reduce it but never to zero | ok | Hedged correctly |
| Invented citation | ok | Labelled invented |

## Pretraining
| Claim | Verdict | Source / reason |
|---|---|---|
| Trillions of tokens for large models | ok | e.g. Llama 3 (15T per its paper) |
| Text itself is the answer key, no labelling | ok | Self-supervised learning |
| Weeks to months, thousands of GPUs | ok | Order of magnitude, labelled typical |
| Larger models with more data and compute predict better | ok | 2001.08361, 2203.15556 |
| 4% / 91% for Paris | ok | Labelled examples |
| Base model may continue a question with more questions | ok | Flagged as common failure |

## Post-training
| Claim | Verdict | Source / reason |
|---|---|---|
| Instruction tuning then preference tuning (RLHF, DPO) then safety | ok | 2203.02155, 2109.01652, 2305.18290, 2212.08073 |
| RLHF uses a reward model; DPO skips it | ok | 2305.18290 |
| Some pipelines use AI rankings | ok | Constitutional AI |
| Safety training can be bypassed | ok | Hedged |
| Chat (instruct) model = base + post-training | ok | |
| Facts come mostly from pretraining | ok | |

## Reasoning models
| Claim | Verdict | Source / reason |
|---|---|---|
| 9:40 + 2 h 35 = 12:15 (12:05 is the wrong example) | ok | Arithmetic |
| Standard model "has no room to work the steps out" | fixed | Overstated (standard models can also write steps); now "writes no working first, so it has little room" |
| Trained with rewards on automatically checkable problems | ok | DeepSeek-R1 2501.12948; framed as one openly published approach |
| Thinking tokens usually billed as output tokens | ok | Common provider practice (check docs) |
| 600 thinking and 20 answer tokens; 12 s vs 1 s | ok | Labelled examples |
| Can still be wrong; use where steps matter | ok | Hedged |
| Papers CoT 2201.11903, Let's Verify 2305.20050 | ok | Titles resolved |

## Test-time compute
| Claim | Verdict | Source / reason |
|---|---|---|
| 17 x 24 = 408; 340 + 68 = 408; 408 / 24 = 17; 418 and 398 wrong | ok | Arithmetic |
| Majority vote of 408, 418, 408, 408, 398 gives 408 | ok | |
| Diminishing returns; cost about N times for N samples | ok | 2408.03314, 2407.21787; percentages labelled made-up |
| Voting fails if most common answer is wrong | ok | 2203.11171 |
| Verifier / search checks partial steps | ok | 2305.20050 |
| Extra answer-time compute can beat a bigger model | ok | Hedged in paper blurb ("when") |

## Multimodality
| Claim | Verdict | Source / reason |
|---|---|---|
| Images cut into patches and embedded like tokens | ok | ViT 2010.11929 |
| Audio via speech-to-text chain or native model | ok | Whisper 2212.04356; both designs in use |
| Diffusion image generators, often separate from the chat model | ok | 2112.10752 |
| "Image generation is usually a separate diffusion model" (answer card) | fixed | Some chat models now generate images natively; changed to "often ... though some" |
| Receipt 3.50 + 8.90 + 4.20 = 16.60 | ok | Arithmetic |
| Small text misread; large images cost more tokens | ok | Hedged |
| CLIP 2103.00020 | ok | Title resolved |

## Teaching check
No forward dependencies found: later topics (RAG, tool calling, temperature, guardrails, RLHF, DPO, prompt caching) are only named as "covered in ...". One running example per lesson. Base vs chat is consistent across lessons 1, 7 and 8.

## Totals
8 fixes in 4 lessons (generates-text 1, token 3, reasoning-models 1, multimodality 1; vocabulary figure in two places). Rebuilt all four; desktop and phone checks show no errors. Could not verify: the OpenAI token rule of thumb page and the Llama 3 "15 trillion" body text (both from prior knowledge).
