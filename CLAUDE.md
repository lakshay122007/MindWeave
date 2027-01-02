# MindWeave: instructions for Claude

Read this file first, then `docs/PROGRESS.md`. Read the other files in `docs/` when the task needs them.

## What this project is

An interactive study website for psychology. Anyone, anywhere, searches a topic in everyday words and learns it with no background needed. Three modes: student, teacher/professor, researcher. It is meant to grow to 27 subjects.

The owner is Lakshay (GitHub `lakshay122007`), a CS and AI student with a psychology minor, building on a Mac with VS Code. He prefers plain, simple explanations.

## Rules that always apply

1. **Not specific to any college.** No college or instructor names, exam weightages, mid-term or end-term filters, week numbers, class activities or assignments. College outlines only help decide which topics to cover.
2. **All subjects matter.** "Thinking and reasoning" was only ever an example. Do not centre the site on cognitive psychology.
3. **No background assumed.** Start from a question and a plain explanation; put depth behind it.
4. **Design:** follow `docs/DESIGN.md`. It must not look AI-generated.
5. **Accuracy:** write in our own words, cite sources, mark unreviewed pages as unreviewed. Never invent studies, figures or citations.
6. **Safety:** teach about disorders and therapy; never diagnose or counsel a visitor.
7. **Privacy:** the repository is public. Never commit keys, `.env*` files, college documents, faculty slides or personal data.
8. **Do not rush.** Check alignment, layout and behaviour on laptop and phone widths.
9. **Honesty:** say what was not tested and what is only a placeholder or a plan.
10. **Docs stay current:** every design change or new request from Lakshay goes into `docs/` in the same job.
11. **Preview before push:** for new features, content and design changes, show Lakshay screenshots (and a short recording for motion) in the chat, and push only after he says yes. Error fixes, logic fixes, code improvements and optimisations can be pushed without asking; tell him what changed.

## How to work

1. One job per chat. Agree on what "done" means before building.
2. `git pull` first.
3. Build, then run `pnpm lint && pnpm test && pnpm build`.
4. Click through the running app (`pnpm start`) on a 1280px and a 390px screen, and look at screenshots.
5. Update `docs/PROGRESS.md` (and the other docs if a decision changed).
6. Show the preview in the chat. After Lakshay approves, commit and push. Commit with author `Lakshay Goyal <lakshay11goyal@gmail.com>` and Claude in the co-author line. Keep commit messages short and plain. He runs `git pull` and reports what looks wrong.

## Commands

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm test
pnpm build && pnpm start
```

## Code map

| Path | Holds |
| --- | --- |
| `app/page.tsx` | Home |
| `app/course/page.tsx` | Introduction to Psychology (`?topic=<id>` opens a topic) |
| `app/subjects/page.tsx`, `app/desk/page.tsx` | Subject list, dashboard |
| `app/globals.css` | All styles and colour tokens (plain CSS) |
| `components/store.tsx` | Progress (localStorage key `mindweave`), mode, toast with undo |
| `components/DotField.tsx`, `lib/shapes.ts` | The home dot animation and its figures |
| `components/ThreadStory.tsx`, `lib/figures.ts` | Thread drawings on the course page |
| `components/Threads.tsx` | Woven lines behind the home hero |
| `lib/repaint.ts` | Animated mode and theme colour changes |
| `components/Hero.tsx`, `lib/search.ts` | Search |
| `lib/topics.ts`, `lib/subjects.ts` | Content |
| `app/course/[id]`, `components/lessons/`, `lib/content/`, `lib/lessons.ts` | Full topic pages |
| `components/lessons/BrainAtlas.tsx`, `lib/atlas.ts` | 3D brain (three.js); model in `public/models/brain/` (CC BY-SA 4.0, keep the credits) |
| `components/lessons/parts.tsx` | List, Table, More, Slider, Terms shared by topic pages |
| `tests/` | Vitest tests |

This is Next.js 16. Check the docs bundled in `node_modules/next/dist/docs/` before relying on memory of older versions.
