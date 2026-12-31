# Design

## Direction

A field of dots that regroups into figures (question mark, brain, eye, spiral, network and more). It comes from Gestalt grouping: you see a shape because your mind groups the dots. It is the one bold element; keep everything else calm. Lakshay approved this direction.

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

| Token | Value | Use |
| --- | --- | --- |
| `--paper` / `--paper2` | `#eef1ec` / `#e2e8e1` | Page, tinted band |
| `--ink` / `--soft` / `--line` | `#13221f` / `#4c5f5a` / `#c3cdc7` | Text, secondary text, rules |
| `--deep` | `#0f3b37` | Header and dark bands |
| `--spark` | `#f2a91f` | Buttons, highlights, dots |
| `--coral` | `#d8492c` | Sparing contrast |
| `--accent` | `#2452c9` | Links, numbers, progress |

Teacher mode: deep `#5a1f17`, accent `#b23a20`, spark `#ffc94d`. Researcher mode: deep `#152a52`, accent `#1d6b55`, spark `#8fe0b0`.

The site has one light look with dark bands. A full dark theme is planned but not built.

## Type

Bricolage Grotesque for headings, Atkinson Hyperlegible for text (both self-hosted). Text lines stay under about 62 characters.

## Motion

- Dots ease towards a figure and move away from the pointer.
- On the home page the figure follows the search.
- Rings, contour lines and word rows move at different speeds on scroll.
- A sticky panel changes as each lesson step scrolls past.
- Mode switch: sliding pill and colour transition.

Still wanted: true 3D (brain, neurons), background images, Motion-based transitions, a drugs-and-brain style scroll story.

## Images

Original art only so far. Pinterest is for mood reference, since most images there belong to someone. Use Lakshay's own or openly licensed images, and record each licence.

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
