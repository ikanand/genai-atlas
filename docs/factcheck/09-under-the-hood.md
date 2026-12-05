# Fact-check: 09-under-the-hood (10 lessons)

Method: every claim in narration, quiz, reference cards and scene data was read. All 23 cited or related arXiv ids were resolved on arxiv.org/abs and the titles match the citations. Abstracts of Mixtral, Chinchilla, Kaplan and Position Interpolation were read for the numbers. All example numbers (BPE counts, vectors, distances, cosines, attention weights, sinusoidal values, compute budgets) were recomputed from the data in each scene. Web search was not needed; arXiv was reachable.

## Tokenizer (BPE)
| Claim | Verdict | Source / reason |
|---|---|---|
| Pair "e s" appears 9 times; merges es, est, lo, low; 10 letters, 14 pieces after 4 merges | ok | Recomputed from the corpus low x5, lower x2, newest x6, widest x3 (tie rule stated) |
| "lowest" -> low + est by replaying rules | ok | Replayed by hand |
| Real vocabularies "around 100,000" | fixed | Now "often around 100,000" (narration, scene, answer wording kept as "tens of thousands to around a hundred thousand") |
| "nothing is out of vocabulary" | fixed | True only for byte-level pieces; answer card now says so (step 1 footnote already did) |
| Tokenizer is model-specific; changing it means retraining | ok | Standard |
| Digit and code splits | ok | Labelled examples; footnote says tokenizers differ |
| Papers 1508.07909, 1808.06226, 2305.15425 | ok | Titles and descriptions match |

## Vector
| Claim | Verdict | Source / reason |
|---|---|---|
| Coffee length 0.92 | fixed | True for the two plotted numbers (0.9, 0.2); the full 3-number vector has length 1.29. Narration now says "Using the two numbers on our map" |
| Coffee-tea 0.40, coffee-juice 1.14 | ok | Computed on the two plotted numbers; footnote says so |
| Length = sqrt of sum of squares; doubling tea doubles length, keeps direction | ok | Maths |
| Embeddings have hundreds to thousands of numbers (384, 768, 1,536 typical) | ok | Common model sizes |
| Papers 1301.3781, 1310.4546 | ok | Titles resolved |

## Embedding
| Claim | Verdict | Source / reason |
|---|---|---|
| Similar meaning gives nearby vectors; context changes the vector; older word vectors fixed per word | ok | word2vec 1301.3781, BERT 1810.04805 |
| Quiz distractor: "you cannot rebuild the exact text from [an embedding]" | fixed | Overclaim: embedding inversion can recover much of a text (Vec2Text, arXiv 2310.06816). Reworded to "not made to be decoded back, but not a safe way to hide text" |
| Vectors from different models not comparable, may differ in length | ok | Standard |
| Embeddings can miss exact codes or negation (answer card) | ok | Widely observed; stated as a risk to test |
| Papers 1301.3781, 1908.10084, 1810.04805 | ok | Titles resolved |

## Similarity and distance
| Claim | Verdict | Source / reason |
|---|---|---|
| Distances 0.28 and 0.99; dots 0.56 and 0.26; cosines 0.94 and 0.35 | ok | Recomputed from Q=[.8,.2], R=[.6,.4], P=[.1,.9] |
| Long article: distance 0.82, dot 1.36, cosine 1.00 | ok | L=[1.6,.4]=2Q, recomputed |
| Normalised: dot = cosine, distance gives the same ranking | ok | Maths |
| Use the measure the model was trained for | ok | Standard guidance |
| Papers 1908.10084, 2004.04906 (DPR uses dot product), 1301.3781 | ok | Titles resolved |

## Semantic search
| Claim | Verdict | Source / reason |
|---|---|---|
| Scores 0.94, 0.74, 0.68; invoice and pizza dropped | ok | Recomputed cosine; 0.47 and lower for the rest. Distance order matches the narration |
| Neighbour order reset, email, billing | ok | Distances 0.28, 0.57, 0.76 |
| Exact codes (E-4012) can be missed | ok | Scores labelled made-up examples |
| Papers 2004.04906, 1908.10084, 2005.11401, 1702.08734 | ok | Titles resolved |

## Transformer
| Claim | Verdict | Source / reason |
|---|---|---|
| Original paper: 6 encoder and 6 decoder blocks | ok | 1706.03762 |
| Block = attention then feed-forward, residual + normalise | ok | 1706.03762, 1512.03385, 1607.06450 |
| 8 tokens in the sentence | ok | The, king, ate, an, orange, because, he, was |
| Most LLMs decoder-only | ok | Common knowledge, stated generally |
| 60/25/15 percentages, "hungry" 38% | ok | Labelled examples |

## Attention
| Claim | Verdict | Source / reason |
|---|---|---|
| Softmax of scores (-3, 4, -3, -3, 3.1, -3, 2.6) gives about 0.60 / 0.25 / 0.15 | ok | Recomputed: 0.603, 0.245, 0.149 |
| New vector for "he" is close to king | ok | Mix [.6,.3,.7,.1] vs king [.8,.2,.7,.1] |
| Scores divided by sqrt of key length | fixed | Wording: "key size" (the key dimension) |
| 8 heads in the original Transformer | ok | 1706.03762 |
| n x n scores; 1,000 tokens = 1 million, 100,000 = 10 billion; causal mask halves it | ok | Arithmetic |
| Papers 1706.03762, 1409.0473 | ok | Titles resolved |
| "Attention weights are not a full explanation" | ok | Known caveat (Jain and Wallace 2019, not cited in the lesson; not fetched) |

## Positional encoding
| Claim | Verdict | Source / reason |
|---|---|---|
| Dog at position 0 = [0.8,1.1,0.6,1.2]; at position 2 = [1.7,-0.3,0.6,1.2] | ok | Sinusoidal formula with d=4, recomputed |
| BERT learned positions, 512 | ok | 1810.04805 |
| RoPE rotates queries and keys; score depends on distance | ok | 2104.09864 |
| Position interpolation scales positions down, short fine-tune, for RoPE models | ok | Abstract of 2306.15595 |
| "Every Transformer model uses some form of positional information" | fixed | Softened to "Nearly every" (some decoder-only models without explicit positions exist) |
| ALiBi paper 2108.12409 | ok | Title resolved; not used in narration |

## Mixture of experts
| Claim | Verdict | Source / reason |
|---|---|---|
| Mixtral 8x7B: 8 experts, 2 per token, about 47B total, 13B active | ok | Abstract of 2401.04088 |
| Matches or beats Llama 2 70B | ok | Same abstract |
| 8x7B is not 56B because attention is shared | ok | 47B in the paper |
| 0.58 and 0.42 are the two kept scores rescaled | ok | Labelled example |
| "Over a whole text every expert gets some tokens" | fixed | Not guaranteed; now "training tries to spread the tokens over all experts" |
| Experts are not human-labelled topic specialists | ok | Mixtral paper reports no clear topic specialisation (from memory of the paper body; not re-read) |
| Load-balancing term (Switch Transformer) | ok | 2101.03961 |

## Scaling laws
| Claim | Verdict | Source / reason |
|---|---|---|
| Loss is a power law in size, data, compute; trends over more than seven orders of magnitude | ok | Abstract of 2001.08361 |
| Kaplan: large models, modest data, stop before convergence | ok | Same abstract |
| Chinchilla: scale size and tokens equally; 70B vs Gopher 280B, 4x more data; MMLU 67.5%, more than 7% over Gopher | ok | Abstract of 2203.15556 |
| About 20 tokens per parameter (1.4T / 70B) | ok | Derived ratio, widely quoted; flagged as a rule of thumb |
| Compute about 6 x params x tokens; all three options 1.2 x 10^20 | ok | Recomputed: 4B x 5B, 1B x 20B, 0.25B x 80B |
| Some recent models train far past compute-optimal | ok | Stated as "reported"; no specific model named |
| The "3 x 1.3 and 2 x 2" split of a 4x budget | ok | Labelled invented example |

Unverified: only the Mixtral "no topic specialisation" finding (body text not re-read) and the Jain and Wallace attention-explanation caveat (not cited, general knowledge).
