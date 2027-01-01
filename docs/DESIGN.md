# Design

## Direction

"Weave", from the name. Surfaces look like cloth (fine grain and thread weave over one colour). Two bold elements, one per page: the home page has a field of dots that regroups into figures as you search; the course page has thread drawings that stitch themselves in. Do not repeat one page's figure on another.

## Never

- Card grids of identical rounded boxes.
- Purple "AI" colours, decorative gradients.
- All-capitals eyebrow labels, one highlighted word in a headline, emoji as icons.
- Animation that teaches nothing.

## Always

- One 1140px column; sections start on the same left edge.
- Ruled rows and space to group things, not boxes.
- Plain, short, active wording in sentence case.
- Works at 390px; visible keyboard focus; respects reduced motion.
- Readable before any animation runs.

## Colours (tokens in `app/globals.css`)

| Token | Light | Dark (student) | Use |
| --- | --- | --- | --- |
| `--paper` / `--paper2` | `#eef1ec` / `#e2e8e1` | `#0b1918` / `#102221` | Page, tinted band |
| `--ink` / `--soft` / `--line` | `#13221f` / `#4c5f5a` / `#c3cdc7` | `#e7eee8` / `#9db5ae` / `#24403c` | Text, secondary text, rules |
| `--deep` | `#12403b` | `#050f11` | Top bar and dark bands |
| `--spark` | `#f2a91f` | `#e9b04a` | Buttons, highlights |
| `--on-spark` | `#13221f` | same | Text on spark |
| `--accent` | `#2452c9` | `#8db2ff` | Links, numbers, progress |

Each mode keeps its own hue in both themes: student pine, teacher brick (dark: wine), researcher navy (dark: deep indigo). Dark is never plain black. The theme follows the device until the visitor picks one, and is remembered in `localStorage` (`mindweave-theme`).

## Parts

- **Top bar:** floating rounded bar with the woven mark, page links, mode switch and theme button. On phones the name is hidden and it takes two rows.
- **Search:** large rounded field with a magnifier, `/` key hint and an arrow button; lifts and gets a ring on focus.
- **Popular words:** small chips with a short thread mark, not underlined text.
- **Course page:** title with a string-art curve, then four stops hanging from a stitched centre line, alternating sides.

## Topic rows and pages

- A row opens to a question, a short definition and "Learn in depth". All teaching lives on `/course/<id>`.
- "Mark studied" (tick) and bookmark are icon buttons, filled when on.
- From topic 2 on, add a visual only where it really helps understanding; topic 1 is not the measure. A lesson need not be all reading: it can have diagrams to operate (topic 1 has a goal loop, a problem-and-branches web, a step-through of the four inner parts and a myth-or-fact game). Charts use only real data or the reader’s own answers, never made-up figures.
- Topic page: dark title band, contents list on the left (hidden on phones), then sections that each let the reader do something: pick, switch, open or answer. The first one is the template.
- Dark theme hover uses `--hover`, which is lighter than the page so it shows.

- Smooth text (from topic 2): headings wipe in from the left, other blocks rise gently, once. Off with reduced motion; readable without JavaScript.
- Plain English with correct terms: short sentences, term and meaning lists, tables for comparisons.

- Charts: labelled axes, light grid, a readout of the value, and custom-styled controls (never the browser's plain slider).

- Sections blend in the dark theme only (Lakshay found the fade too much in light, which keeps clean edges): a dark band fades into the page over about 150px (110px on phones), eased, with the weave fading out together with the colour, with no text inside the fade. One texture strength throughout each theme; keep the grain quiet, especially in dark.

## 3D atlas

- A dark stage in both themes, so the coloured parts read clearly. Colours identify parts, and the page says a real brain is not coloured.
- Drag turns; on phones up and down still scrolls the page. Zoom with the buttons, or Ctrl and scroll. Nothing spins by itself.
- The chosen part's name floats beside it, and its explanation sits under the model inside the same dark stage, so no scrolling is needed. Reset returns to the start; tapping empty space clears the choice.
- Everything in the 3D view is also reachable from a list of buttons. Views carry their anatomical words (lateral, anterior, dorsal).
- Picking a deep part fades the rest so it shows through.
- On phones, wide tables on the brain page become one labelled block per row.

## Diagrams

- Filled, rounded shapes with a soft shadow, not bare lines. Cells, myelin and signals keep the same colours in every diagram (`.diagram` tokens in `app/globals.css`), with a dark set.
- Movement shows which way a signal goes; reduced-motion turns it off.
- Choosing something shows its picture and words beside the control.

## Type

Bricolage Grotesque for headings, Atkinson Hyperlegible for text (both self-hosted). Text lines stay under about 62 characters.

## Motion

- Home: dots ease towards a figure and move away from the pointer; the figure follows the search.
- Woven lines and word rows move on scroll.
- Course page: each drawing stitches in when it scrolls into view.
- A sticky panel changes as each lesson step scrolls past.
- Mode change: the new colour glides in from the left behind a wide soft edge (View Transitions API). Woven strips were tried and Lakshay found them odd; keep transitions smooth.
- Theme change: a circle of the new theme grows from the button, which morphs between sun and moon.
- With reduced motion, or in a browser without View Transitions, colours change at once.

Still wanted: background images, Motion-based transitions, a drugs-and-brain style scroll story.

## Images

Original art, plus one 3D brain model (`public/models/brain/ATTRIBUTION.md`, CC BY-SA 4.0). Pinterest is for mood reference, since most images there belong to someone. Use Lakshay's own or openly licensed images, and record each licence.

## The "8 heuristics"

Read as Shneiderman's eight golden rules (Lakshay has not confirmed; Nielsen's list has ten).

| Rule | Here |
| --- | --- |
| Consistency | Same header, rows, buttons and words everywhere |
| Shortcuts | `/` for search, arrows and Enter in results, 1 to 4 in Stroop |
| Feedback | Toasts, progress bar, answer checks |
| Closure | Clear end of each test with a result |
| Prevent errors | Suggestions while typing, "Did you mean" |
| Easy undo | Undo on studied and saved |
| User in control | Nothing autoplays with sound; tests start on request |
| Low memory load | Desk shows next, saved and recent topics |
