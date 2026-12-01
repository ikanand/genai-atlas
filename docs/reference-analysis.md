# What we learned from designed-to-scale

Source: https://designed-to-scale.vercel.app (lessons `#/hld-lld/1` and `#/design-chat/6`, studied 2026-12-01).
We take the teaching and design **patterns**, never their artwork, text or lessons.

## Tokens
Their tokens match ours: paper `#f4ebe0`, ink `#1d1b18`, card `#f8f0e6`, line `#ddd3c5`, radius 12px.
Difference: they use JetBrains Mono everywhere; we use IBM Plex Mono for headings and Plex Sans for explanations (readability in long text).

## Lesson page anatomy
- Top: title, one-line subtitle, chips (time, level, step count).
- **Metric chips** above the scene (e.g. delivery time 110 ms, open connections 20 M · 100 gateways, can lose a message: no, order guaranteed: yes). They **change as the design changes** (100 gateways becomes 99 when one dies).
- In `hld-lld`, the chips are a "zoom level" strip: ZOOM LEVEL · BUILDING BLOCKS · YOU PRODUCE.
- Scene (one persistent isometric canvas for the whole lesson), Replay and Pause buttons, flow legend at the bottom-left.
- Right panel: STEP n / N, a **tag** (PROBLEM, SOLUTION, TECHNIQUE, TRADE-OFF), a title, 2 short paragraphs, a key-idea box, Back / Next.
- Bottom: numbered step line, "you'll learn" checklist, course tree with progress.

## Story shape (design-chat, 12 steps, 14 min)
1. State the requirement with numbers (20 million connections, in order, exactly once).
2. Start with the simplest design; each step is a **problem** that breaks it, then a **solution** or **technique**.
3. Named **cases** make problems concrete: "Bob is in a tunnel", "sent twice, shown once", "a gateway dies".
4. A **trade-off** step says what we give up ("online" and "typing…" are ephemeral on purpose).
5. **Link back** to earlier lessons ("fix it the way Timeouts & Retries taught").
6. **Recap = decision table**: QUESTION | DECISION | BECAUSE.

## Scene vocabulary
- Hexagon block with icon and name = a service (colour per role: blue core service, green sessions/couriers, orange gateway, purple payments, yellow push).
- Cylinder = a data store, with a pill naming it ("message store", "key-value", "SQL").
- Isometric tile with a phone or people = clients.
- Dashed outline on the floor = the boundary being discussed (whole system, or one service).
- **Packets travel along lines**; packet colour = flow type, with a legend (message, store write, lookup, push, heartbeat, failed request).
- **Callout pills attached to objects** carry facts (`conv 88 · next seq 43`, `bob: online · 30 s TTL`, `retry · same id 7f3a`).
- **Small cards** appear beside the scene for rules and decisions (DECISIONS AT THIS LEVEL, ORDER STATES with the forbidden transition in red, THE PROMISE with an API contract).
- **Failure is shown, not told**: a node gets a red X, the counter changes (100 to 99), traffic reroutes.
- The same scene is reused in every step; steps add or highlight, they don't redraw.

## What we adopt
- Step tags and the decision-table recap in every design-style lesson (see `.claude/skills/system-design-lesson/SKILL.md`).
- Metric chips that update with the design.
- Flow-type legend and packet colours.
- Cloud variants (Azure, AWS, GCP) as a separate layer on top of vendor-neutral designs.
