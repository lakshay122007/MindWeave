# Progress

Last updated: 2 January 2027. Update at the end of every job.

## Done

- Research and planning (also in Lakshay's private Claude doc: https://claude.ai/artifact/LiP3xCJwR7tGvU4xbsULPc; these files are the working copy).
- Design prototype, approved in direction.
- Next.js app pushed to GitHub: home (search, word rows, questions, memory lesson, digit span, modes), subjects (27), Introduction to Psychology (13 topics, dot story, filter, studied/saved, Stroop), desk.
- Lint, 2 search tests and build passed; clicked through at 1280px and 390px.

- 31 December: cloth texture, floating top bar, new search bar and chips, soft sweeping mode transition, dark mode with its own transition, thread-drawn course intro. Checked at 1440px and 390px in Chromium.

- 31 December: full page for topic 1, "What psychology is" (`/course/psychology`), written in our own words from material Lakshay sent; "Learn in depth" panel; new studied and bookmark buttons; darker dark theme.

- 31 December: interactive visuals added to topic 1 (goal loop, branch web, inner-instrument walk-through, myth-or-fact game).

- 31 December: topic 2, "Research methods" (`/course/methods`), with three visuals and smooth text; approved.

- 1 January: topic 3, "Brain and nervous system" (`/course/brain`). Lakshay asked for many more interactive diagrams, a detailed 3D brain atlas and a simulation. Built: 3D atlas (parts list, tap to name, five views, cut in half, see-through, wiring, blood vessels, cranial nerves, four guided walks), neuron, firing simulation, myelin race, synapse with drug effects, neurotransmitter picker, nervous-system tree, reflex arc, autonomic switch, gland map, stress loop and plasticity. Approved and pushed.

- 1 January: fixed repeated table keys on the brain page and a server/browser mismatch in the correlation graph.

- 1 January: Lakshay tested the brain page and asked for fixes, pushed directly at his request. Atlas: Reset button, tapping empty space clears, other parts can be tapped while a deep part is shown, and the name and explanation now sit on the 3D view. Diagrams redrawn with filled shapes and moving signals; the slider handle is back on its bar; the nervous system tree has a body figure beside it.

- 2 January: topic 4, "Sensation and perception" (`/course/perception`), with design-and-behaviour material blended in, and topic 5, "Learning and memory" (`/course/memory`). Lakshay asked for both together and for them to be pushed directly. Demos include thresholds, signal detection, change blindness, grouping, depth, illusions, the Fogg model, a cancellation maze, Pavlovian conditioning, reward schedules, a partial-report test and a free-recall test. All topic pages now have grouped contents with a position marker, a jump menu on phones, fold-away detail and (on the new pages) searchable key terms.

## Not done

- Lakshay has not yet confirmed it runs on his Mac.
- Not deployed (no Vercel yet).
- No accounts, database, teacher tools or researcher tools (those modes are labelled "planned").
- No citations, review, flashcards, self-tests, videos or background images.
- Backend, sign-in for teachers and researchers, accounts and database: planned for later.
- Search covers only the 13 introduction topics.
- Topics 4 and 5: timed demos (flicker, letter flash, word list) need a check by a person on a real phone. The afterimage depends on the screen. Curves marked as sketches are not data.

## Known problems and open checks

- New colour transitions are not yet tested in Safari or Firefox.
- Motion and scrolling need a human check; screenshots cannot show them well.
- Phone: the sticky lesson panel can cover lesson text; the home headline wraps unevenly.
- Brain page: 3D tested only in Chromium with software graphics; speed on a real phone is not tested. The model is a 4.6 MB download, fetched only near the atlas. Deep nuclei are approximate; the insula is marked only by its surrounding groove. Anatomy labels and texts need review by someone who knows neuroanatomy.
- Only search, the atlas mapping and the neuron model have tests; there are no browser tests in the repository.
- The earlier chat preview is named "Mindfield"; the app is MindWeave.

## Questions for Lakshay

1. Hours per week, to fix the dates.
2. (Answered: Nielsen's, which number ten.)
3. A general name for the "Exam" depth level.
4. Keep plain CSS or move to Tailwind?
5. Is the public repository intended?
6. 3 to 5 screenshots of designs you love, and any images you want used.

## Next

Topics in order. For each: Lakshay sends material, we build the page.

1. What psychology is: built and approved. Still needs review and checked references.
2. Research methods: built and approved. Needs review and checked references.
3. Brain and nervous system: built and approved. Needs review and checked references.
4. Sensation and perception: built. Needs Lakshay's check, review and checked references.
5. Learning and memory: built. Needs the same.
6. Thinking and reasoning next.

## Decisions log

- 2026-12-27: all-in-one, three-mode study platform; all subjects.
- 2026-12-30: dot-field design; home page first; no college-specific content; app named MindWeave; plain CSS kept for now; code pushed to `main`.
- 2026-12-31: weave design direction; dark mode; docs updated with every change; preview in chat before every push.
- 2026-12-31: build topics in order; dropdown gives only a definition, teaching lives on the topic page.
- 2027-01-01: topics that need visual learning get rich interaction; 3D uses three.js and an openly licensed model (CC BY-SA 4.0), with credit shown on the page.
- 2027-01-01: fixes and optimisations may be pushed without a preview; new work still needs Lakshay's approval.
- 2027-01-02: usability follows Nielsen's ten heuristics; long topics stay light by showing a short lead and a demo, with detail folded away.
