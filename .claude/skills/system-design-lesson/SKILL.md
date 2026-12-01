---
name: system-design-lesson
description: Build an architecture or system-design lesson (for example design a RAG system, an agent platform or an AI gateway), vendor-neutral first with Azure, AWS and GCP variants. Use when a lesson is about how components fit together, not how one concept works.
---

# System-design lessons

Read first: `docs/reference-analysis.md`, `.claude/skills/explain-concept/SKILL.md`, `.claude/skills/build-lesson/SKILL.md`.

## Shape
1. **Requirements with numbers** as metric chips above the scene (users, latency, cost, "can lose data: no").
2. **Simplest design first** (client, service, store). Every later step is a problem that breaks the design, then the fix.
3. **Step tags**: PROBLEM, SOLUTION, TECHNIQUE, TRADE-OFF, CASE, RECAP.
4. **Named cases** for failures ("the model API returns 429", "a gateway dies"). Show the failure on the scene (red X), update a metric chip, then show the fix.
5. **Each fix adds one box or one label.** The scene persists; steps add or highlight.
6. **Trade-off step**: what we gave up and the option we did not choose.
7. **Recap as a decision table**: QUESTION | DECISION | BECAUSE.
8. Link back to the concept lessons it builds on; never use a concept that is taught later.

## Scene vocabulary (see `docs/design-system.md`)
Hexagon = service. Cylinder = store. Tile with device = client. Dashed floor outline = boundary. Packets travel along lines; colour = flow type with a legend.
Callout pills attached to objects carry facts. Small cards beside the scene hold rules and decisions.

## Vendor neutrality and cloud variants
- The main lesson uses generic boxes only: gateway, queue, cache, vector store, model endpoint, identity provider.
- A separate **"In practice" tab** (layer 2) holds one mapping table per cloud:

| Generic box | Azure | AWS | GCP |
|---|---|---|---|
| Model endpoint | (fill from official docs) | | |

- Cloud variants reuse the same scene with each box's badge swapped to the cloud service name. Verify service names against official docs and set `last_reviewed`; names change often.
- Never mix clouds in one diagram unless the lesson is about multi-cloud.
