# Motion

**Library:** [GSAP](https://gsap.com) `3.12.5` from `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`
(core only, no plugins needed). CSS transitions only for small UI states (hover, chip colour).
Do not add other animation libraries.

## Principles
1. **Motion explains.** Every move shows cause and effect: data travels, a list scrolls to a row, a number counts up.
2. **One thing at a time.** Stagger related items; don't start a new idea until the last one has landed.
3. **Never crop.** Desktop keeps the whole scene in view and dims inactive parts. Zoom only on phones, with frames that contain all of the step's content.
4. **Calm and quick.** No bouncing logos, no spinning, no looping decoration.
5. **Respect `prefers-reduced-motion`**: jump to the end state of each step.

## Motion vocabulary: which one when
| Motion | Use when | How | Duration / ease |
|---|---|---|---|
| Focus | Show which station is active (desktop) | `focus(tl, keys, at)` dims other zones to 0.35 | 0.5s |
| Camera move | Phones only: frame the step's content | `cam(tl, key, at)` tweens the SVG `viewBox` to a portrait frame | 1.1s, `power2.inOut` |
| Reveal | An element appears for the first time | `autoAlpha 0→1`, small `y` or `x` offset | 0.4–0.6s, `power2.out` / `back.out(1.6)` |
| Travel (packet) | Data moves between stations | `travel(tl, path, obj, at, d)` along a dashed connector | 0.8–1.4s, `power1.inOut` |
| Move | An object changes place (token drops onto a block, row flies to a table) | `to({x,y})` | 0.8–1.3s, `power3.inOut` |
| Split | Something is cut into parts | Scissors pass over cut lines, pieces spread with `back.out(2)` | 0.4s per cut |
| Scroll-to | Looking up an entry in a list | Tween the list group `y`, then highlight the row | 1.6–1.8s, `power2.inOut` |
| Highlight | Point attention at one item | Fill flash `yoyo repeat 3` or outline ring | 0.25s ×4 |
| Pulse | A station receives something | `pulse(tl, badge, at)` scale 1→1.15→1 | 0.4s total |
| Count-up | A number is produced or changes | `count(tl, textEl, from, to, at)` | 0.7–0.9s, `power2.out` |
| Fill | A value becomes visible as colour | Tween `fill-opacity` of a cell or bar width | 0.5–0.9s |
| Draw line | A connection is established | Tween `stroke-dashoffset` | 0.8s, `none` |
| Drop | A marker lands on a map | `to({y})` with `bounce.out` (use rarely) | 0.6–0.8s |

## Timing per step
- 6–12 seconds per step. Start the first move at 0.2–0.4s, after the camera settles if it moves.
- Stagger lists by 0.1–0.15s. Leave 0.5s of stillness at the end so the learner can read.

## Engine rules (see `.claude/skills/build-lesson/SKILL.md`)
Steps use only `to`, `fromTo`, `set`; the player rebuilds the world and fast-forwards earlier steps, so Back, Replay and dot jumps are exact.
