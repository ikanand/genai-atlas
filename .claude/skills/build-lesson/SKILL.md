---
name: build-lesson
description: Build or revise an animated GenAI Atlas lesson page (isometric journey scene, GSAP timelines, step narration, reference sections). Use for any new lesson HTML or animation change.
---

# Build an animated lesson

Reference implementation: `docs/lesson-embedding.html`. Copy it; do not start from scratch.
Read first: `.claude/skills/explain-concept/SKILL.md`, `docs/motion.md`, `docs/design-system.md`, `docs/icons.md`.

## 1. Script before code
Write a table in the PR or a scratch file:

| # | Question the learner has | Step title | What moves on screen | Camera |
|---|---|---|---|---|

Rules: overview first, recap last, 6 to 9 steps, one running example.

## 2. Lay out the journey (world coordinates)
- Stations are isometric tiles on one canvas. Snake layout: row 1 left → right, row 2 right → left.
- Station = base tile `iso(x,y,100,16,C.base)` + block `iso(x,y-34,55,34,C[colour])` + Lucide badge + name pill.
- Leave room beside each station for its pop-out card (lists, tables). Keep cards inside that step's camera box.
- Desktop: the whole world (about 760×570) stays in view; use `focus()` to dim inactive stations. Phones: define portrait (3:4) frames in `PH` that contain all of each step's content.

## 3. Engine pattern (keep it)
- `buildWorld()` creates every element in its starting state (`gsap.set`).
- `STEPS[i](tl)` adds tweens for step i to a paused GSAP timeline. Steps start from the end state of the previous step.
- `go(i)` = `buildWorld()`, fast-forward steps `0..i-1` with `progress(1)`, then play step i. This makes Back, dot-jumps and Replay exact.
- Helpers: `cam`, `travel` (packet along a path), `pulse`, `count` (number count-up).
- Only use `to`, `fromTo`, `set` in steps (no `from`), so fast-forward is reliable.

## 4. Narration object per step
`{t: dot label, tag, q: question this step answers, h: title, b: 2–3 short paragraphs (HTML), k: key idea, f?: honesty footnote}`

## 5. Checks
- `node scripts/check_lesson.mjs docs/<file>.html` and inspect `.shots/` at 1280px and 390px.
- No overlapping labels, nothing cut at camera edges, text ≥ 12px on phone.
- Toggle dark mode. Test keyboard and reduced motion.
- Run the explain-concept review checklist on the narration.
