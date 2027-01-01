# MindWeave

A psychology learning site for anyone. Search a topic in everyday words and start learning, with no background needed.

## What works now

- Home page with topic search, a short memory lesson and a digit span test
- 27 subjects, with Introduction to Psychology open (13 topics)
- A desk that keeps your progress in your own browser
- A Stroop attention demonstration
- Topic pages for the first three topics, including a 3D brain atlas

Teacher and researcher modes are planned. The topic explanations are short starters that have not been reviewed by a psychologist. They are not for diagnosis.

## Run it

You need Node.js 22 or newer and pnpm (`npm install -g pnpm`).

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

## Check it

```bash
pnpm lint
pnpm test
pnpm build
```

## Folders

| Folder | Holds |
| --- | --- |
| `app/` | Pages and global styles |
| `components/` | Search, dot animation, lesson, experiments |
| `lib/` | Topics, subjects, search and dot figures |
| `tests/` | Unit tests |

## Credits

The 3D brain model is by the Z-Anatomy contributors and BodyParts3D (DBCLS), taken from [Brain Project](https://github.com/itayinbarr/brainproject), under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See `public/models/brain/ATTRIBUTION.md`. The Draco decoder in `public/draco/` is Google's, under Apache 2.0.

## Project notes

See `CLAUDE.md` and the `docs/` folder for requirements, plan, design, content and progress.
