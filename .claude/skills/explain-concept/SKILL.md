---
name: explain-concept
description: Turn a GenAI/tech concept into a GenAI Atlas animated lesson that a new learner can follow without losing track. Use when writing or reviewing any topic page, lesson script, step narration or lesson animation.
---

# Explain a concept so a new learner gets it

The reader is smart but new. They have never heard the jargon. They will stop
the moment a step raises a question the lesson does not answer.

## 1. Before writing: answer these five questions
1. **One-line What** (max 20 words, no jargon).
2. **The question it answers**: what problem made people invent this?
3. **One running example** used in every step (e.g. one sentence, one word, one request). Never switch examples mid-lesson.
4. **The journey**: the 4 to 8 stations the example passes through, in order.
5. **The "aha"**: the one picture the learner should remember.

## 2. Story rules
- **Problem first, solved last.** Open with a concrete failure the concept fixes (e.g. keyword search returns the wrong document); close by solving that same example.
- **Assume only earlier lessons.** State what the learner already knows (e.g. "you know a vector is a list of numbers") and build on it.
- **No forward references.** A lesson may only rely on topics that come earlier in `data/curriculum.json`. If you must mention a later idea, say where it is taught ("covered in RAG").
- **Each step answers the question the previous step raised.** Write the question first ("Where does the ID come from?"), then the step.
- **Define every new word the first time, in the same sentence.** "a token, a small piece of text the model knows".
- **Show the real mechanism, simplified, not a metaphor instead of it.** An analogy may support a step, never replace it. Max one analogy per lesson, and only if it is closer to the truth than confusing (no "seat numbers" for IDs: say "row number in the vocabulary list", which is what it is).
- **No puzzles.** Don't use "?", ":" or arrows as notation the learner must decode. Write it out: "king and queen are related".
- **Pick examples everyone knows and that differ clearly** (king / queen / man / woman / apple / orange). Avoid near-synonyms that need explaining (cat / kitten).
- **Say what is simplified.** "Real models have hundreds of columns without names; we name four so you can see the idea."
- **Numbers shown must be honest**: computed from the shown data, or labelled "example".
- **Max 3 short sentences per step** in the narration, plus one optional "Key idea" line.
- End with a recap that replays the whole journey in one view.

## 2b. Teaching patterns to copy
Study these before writing a lesson: 3Blue1Brown (https://www.3blue1brown.com, e.g. the attention lesson) and
Jay Alammar's Illustrated Transformer (https://jalammar.github.io/illustrated-transformer/).
- **Black box first, then open it.** Show what goes in and what comes out; then reveal the parts one by one.
- **Build the system piece by piece.** Add one component per step and **show its output on the running example** (shape and values). Say what the component adds that was missing before.
- **One concrete example all the way through** (Alammar: "The animal didn't cross the street because it was too tired"; 3Blue1Brown: "a fluffy blue creature"). Pick our own, everyday sentence.
- **Give components a human question.** A query is a question a word asks ("who am I about?"); a key is what a word offers.
- **Keep shapes visible.** "8 tokens × 4 numbers in, same shape out" is how learners keep track.
- **Intuition before formula.** Show the weighted mix as weights and bars first; a formula line only after.
- **Say what is simplified** (e.g. "real models mix a separate value vector").
Reference implementation of this pattern: `docs/lesson-transformer.html`.

## 3. Visual rules (match designedtoscale.app quality)
- **One persistent scene** for the lesson, always fully visible on desktop. Steps light up the active station and dim the rest. Use the fewest stations that tell the story (Embedding uses 4).
- **Prefer one structure over two** when the learner can hold it as one idea (e.g. one embedding table row = ID + token + vector).
- **Isometric platform tiles** with thickness, 2px ink outline, pastel top, darker sides. Objects sit on tiles.
- **Outlined pill labels** (white fill, 1.8px ink stroke, mono text) for names and values.
- **Flat pop-out cards** (lists, tables) next to a station when it is in focus.
- **Motion has meaning**: things travel along visible connectors (packets), numbers count up, rows slide out, highlights pulse once. No decorative motion.
- **Timing**: 0.5 to 0.9 s per move, power2/power3 easing, stagger 0.08 to 0.15 s, 6 to 12 s per step. Camera moves 1 to 1.4 s.
- **Fixed colours per role** across all lessons: input text, process, lookup/store, model, output.
- **Icons**: Lucide only.
- Controls: replay step, play/pause, expand; keyboard ← → Space R; swipe on phones.
- Text in the scene stays at least 12px on a 360px-wide phone.

## 4. Review checklist (run before publishing)
- [ ] Read only the narration, step by step: is any word used before it is explained?
- [ ] After each step, write the question a new learner would ask. Does the next step answer it?
- [ ] Is the running example the same in every step?
- [ ] Could someone retell the concept from the recap picture alone?
- [ ] Are all numbers honest or labelled as examples?
- [ ] Phone check at 390px: no overlap, no horizontal scroll, text readable.
- [ ] Light and dark mode both readable.
