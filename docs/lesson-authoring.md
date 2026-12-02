# Lesson authoring (pipeline v1)

A lesson is two small files plus a shared shell. Output is one static HTML page (GSAP + Lucide + IBM Plex from CDNs).

| File | Purpose |
|---|---|
| `lessons/<id>.json` | Meta and reference cards |
| `lessons/<id>.js` | Scene, steps and narration (see contract below) |
| `docs/lib/shell.css`, `docs/lib/engine.js` | Shared. **Do not edit** when writing a lesson. |
| `scripts/build_lessons.py <id>` | Builds `docs/lessons/<id>.html` |

`<id>` = `<chapter-slug>--<topic-slug>`, where the chapter slug is the chapter id without its number and both slugs are kebab-case (`python3 scripts/lesson_id.py <chapter-id>` lists every id and whether it is built). Examples: `llm-basics--token`, `calling-an-llm--openai-compatible-apis`.

## `<id>.json`
`chapter` (chapter id, e.g. `02-calling-an-llm`), `topic` (**exact** topic name from curriculum.json), `title`, `sub` (one line), `minutes`, `steps` (must equal N.length), `remember[]`, `where[]`, `watch[]`, `answer` (60-second architect answer, What/How/With what/Why/Risks, in quotes), `quiz` (question text), `papers[[title,url,desc]]` (only sources you verified; arXiv ids can be checked with `curl -s "https://export.arxiv.org/api/query?id_list=<id>"`), `related[]`, `by[]` (topics that build on this one). Copy `lessons/llm-basics--token.json` as a template.

## `<id>.js` contract
Plain script inserted inside the engine. Define: `function buildWorld()`, `const STEPS=[tl=>{...},...]`, `const N=[{t,tag,q,h,b,k,f?},...]`, `const LEARN=[...]`, `const LMAP=[...]` (one number per step: how many LEARN items are done), `const MQ=[[answer,isCorrect(0|1),feedback],...]` (3 options).
Narration fields: `t` short name, `tag` (THE PROBLEM, STEP n, PROBLEM SOLVED), `q` the question this step answers, `h` title, `b` html paragraphs (max 3 short sentences, define each new word), `k` key idea, `f` optional honesty note (say what is simplified and label example numbers).

`buildWorld()` starts with `resetWorld()`, builds **everything** the lesson will ever show (hidden), and ends with `hid(...allElements)` (autoAlpha 0). Each `STEPS[i](tl)` only adds tweens to `tl`; it must (1) fade out what the previous step left that it does not need, (2) bring in new things, (3) leave an explicit end state, because the player fast-forwards steps 0..i-1 with `progress(1)` when you jump to step i. Use only `to/fromTo/set` (no `from`).

Helpers (already in scope): `$ svg W S hid mk txt pill box panel arrow dot iconEl ih resetWorld count draw inn out travel`; colours `EDGE PAPER TXT MUTE GOOD BAD BLUE GREENBG AMBER DARK`.
- `txt(parent,x,y,s,{fs,wt,fill,a})`, `pill(parent,text,{fs,icon,fill,stroke,tc,ic,w})` (centred on 0,0, then `S(g,{x,y})`), `box(parent,x,y,w,h,{fill,flat,rx})`, `panel(parent,x,y,w,h,title,icon,{head})`, `arrow(parent,x1,y1,x2,y2)`.
- `inn(tl,el,at,{x,y0})` fades in from 12px lower; **it sets y to `y0` (default 0), so for a positioned pill pass `{x,y0}` equal to its position**. `out(tl,els,at)` fades out. `travel(tl,g,x1,y1,x2,y2,at)` moves a packet (`dot(svg)`). `draw(tl,path,at)` draws a line. `count(tl,textEl,from,to,at,dur,fmt)` counts a number up.
- Icons: Lucide names (`docs/icons.md`). If a name does not exist the icon is blank, so pick from the map.

## Visual rules
- SVG viewBox is 600x600, whole scene always in view, no camera zoom. Keep 12px minimum text; mono text is about `0.6 x fontSize` px per character, so check widths (a 500px wide card holds about 50 characters at 15px).
- Stay inside x 10..590 and y 10..590. Nothing may overlap or be cut off. Leave 20px between cards.
- Progressive: empty canvas, one idea per step, step 1 is the problem, last step solves the same running example. One running example, honest numbers, label example numbers.
- Use `panel` cards, pills, arrows with travelling packets, count-ups, bars; vary the picture from step to step. Failure = red X pill (`BAD`). Colours by role: input amber/cream, process blue, store green, model dark, output green.
- 6 to 8 steps. Timing: a step runs 6 to 10 seconds.

## Check (required before you call a lesson done)
```bash
export NODE_PATH=/opt/node-tools/node_modules LIBS=/tmp/atlas-libs SHOTS=/tmp/shots-<id>
python3 scripts/build_lessons.py <id>
FAST=1 node scripts/check_lesson.mjs docs/lessons/<id>.html 1      # end state of every step -> .shots/
python3 scripts/sheet.py /tmp/shots-<id> desktop /tmp/<id>.png               # contact sheet; open it and look
```
Look for overlapping text, cut-off labels, content outside the frame, empty steps, leftovers from the previous step. Fix and repeat. Console errors must be none. Phone sheet: `python3 scripts/sheet.py /tmp/shots-<id> phone /tmp/<id>-phone.png`.

## Content rules
Follow `.claude/skills/explain-concept/SKILL.md`. Vendor-neutral (product names only as examples). Never depend on a lesson that comes later in `data/curriculum.json`; mention later ideas as "covered in <lesson name>". Do not copy text from other sites. No AI attribution lines anywhere. Reference lessons to imitate: `lessons/llm-basics--what-an-llm-is.*`, `llm-basics--how-an-llm-generates-text.*`, `llm-basics--token.*`.

## Navigation
Every lesson page loads `docs/lib/course.js` (generated by `python3 scripts/build_index.py`) and shows the whole course tree with links to every built lesson, plus the Next lesson link. After adding lessons, run `build_lessons.py <id>` then `build_index.py`; already built pages pick up new links without a rebuild.
