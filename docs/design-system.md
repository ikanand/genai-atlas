# Design system

Tokens: `design/tokens.json` (source) and `design/tokens.css` (CSS custom properties, light and dark via `light-dark()`).
Look and feel: calm enterprise learning platform with rich isometric explainer scenes (reference: designedtoscale.app).

## Typography
- **Inter** for all UI text (400–800). Titles 24–30px, weight 800, tracking -0.025em. Body 15px / 1.6.
- **JetBrains Mono** for scene labels, numbers, IDs, code (500–800).
- Labels in sentence case. Small section labels may use 12px uppercase with letter-spacing (UI only).

## Layout
- Lesson page: course nav (248px) | lesson stage | step panel (330px); max width 1560px.
- ≤1240px: course nav folds above. ≤860px: single column, stage full-bleed, Back/Next fixed at the bottom.
- Below the lesson: reference cards in a 3-column grid (Remember, Where you meet it, Watch out, Architect answer, Quick check, Papers, Related, Referenced by).

## Components
| Component | Spec |
|---|---|
| Card | `--surface`, 1px `--line`, radius 12px, `--shadow` |
| Button primary | `--primary` fill, white text, radius 10px, min height 44px |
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
