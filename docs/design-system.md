# Design system

Tokens: `design/tokens.json` (source) and `design/tokens.css` (CSS custom properties, light and dark via `light-dark()`).
Look and feel: warm, light "workbench" theme from the reference (designedtoscale.app): paper background, soft cards, leaf-green active state, isometric explainer scenes. Not bright white.

## Typography
- **IBM Plex Mono** for headings, UI chrome, scene labels, numbers and IDs (400–700). Titles 22–28px, weight 700.
- **IBM Plex Sans** for explanations and body text (15px / 1.6), chosen for readability in long passages.
- Labels in sentence case. Small section labels may use 12px uppercase with letter-spacing (UI only).

## Layout
- Lesson page: course nav (220px) | lesson stage | step panel (300px); max width 1500px.
- ≤1220px: course nav folds above. ≤820px: single column, stage full-bleed, Back/Next fixed at the bottom. ≤600px: the stage turns portrait (3:4).

## Camera rule
On desktop the whole scene stays in view; the active part is lit and the rest dims to 35% opacity. Never crop content. Only phones (portrait stage) use per-step camera frames, and each frame must contain everything that step shows.
- Below the lesson: reference cards in a 3-column grid (Remember, Where you meet it, Watch out, Architect answer, Quick check, Papers, Related, Referenced by).

## Components
| Component | Spec |
|---|---|
| Card | `--surface`, 1px `--line`, radius 12px, `--shadow` |
| Button primary | `--accent-bg` fill, `--accent` border, `--accent-ink` text, radius 10px, min height 44px |
| Chip (meta) | radius 999px, 12px 600, `--sunk` background; level chips use level colours |
| Station chips | "You are here" bar above the stage; active = primary fill |
| Step dots | 9 dots, overview icon first, flag icon for recap |
| Step panel | step label, tag pill, **question this step answers**, title, 2–3 paragraphs, Key idea box, optional honesty footnote |

## Scene components (SVG)
| Component | Spec |
|---|---|
| Isometric tile | rhombus top + two side faces, 2px `--scene-edge`, colours from `station` tokens |
| Station | base tile (half-width 100, thickness 16) + block (half-width 55, height 34) + icon badge + name pill |
| Pill label | white, 2px edge, fully rounded, JetBrains Mono 14–20px |
| Pop-out card | white, 2px edge, radius 12, soft drop shadow |
| Connector | 2.5px dashed `#475569`, packets travel along it |
| Packet | 11px circle `--packet` with white 3px ring |
| Map pin | shadow ellipse + stem + coloured head + pill label |
| Grid | isometric pattern on `--canvas` |

Scene objects keep the same colours in light and dark mode. Only the canvas and grid change.

## Colour roles in scenes
input (text) · process · lookup · model · store · output. Use the station colour for the role, everywhere.
Data series (table columns, chart lines) use `series` tokens in order.

## Architecture scene vocabulary (system-design lessons)
| Element | Look |
|---|---|
| Service | Hexagonal block, icon + name, colour by role |
| Data store | Cylinder with a name pill (`message store`, `key-value`) |
| Client | Isometric tile with a device or person icon |
| Boundary | Dashed outline on the floor |
| Flow | Packet moving along a line; colour = flow type, legend bottom-left |
| Failure | Red X on the node, metric chip updates |
| Callout | Pill attached to an object with one fact |
| Rule card | Small card beside the scene (decision, state list, API contract) |
| Metric chips | Row above the scene, values change as the design changes |
See `docs/reference-analysis.md` and `.claude/skills/system-design-lesson/SKILL.md`.
