# Plan

## Goal

A live website where someone can search any psychology topic and get one accurate, interactive, cited page, where a teacher can run a class from it, and where a researcher can run an approved study on it.

## Targets (proposed, not yet agreed)

These assume 8 to 10 hours of Lakshay's time a week from January 2027. He has not confirmed the number.

| Target | By | Reached when |
| --- | --- | --- |
| Template ready | End of February 2027 | Three very different topics work on one page design |
| Version 1 live | End of April 2027 | One full subject online with search, used by 10 testers |
| Teacher mode | August 2027 | A teacher runs one class |
| Researcher mode | December 2027 | One small approved study is complete |
| Uploads | March 2028 | A student's slides become a correct study page |
| Full site | Mid 2028 | All 27 subjects have core topic pages |

Content is the biggest job. "Full site" means about 5 core topics per subject (roughly 135 pages), with more depth over time.

## Phases

Content is its own track from Phase 3 on. Each phase ends with something usable.

- **0 Planning and design:** topic map, site map and screens, look of each mode, three very different pilot topics.
- **1 Setup and skeleton:** Mac and VS Code setup, project and GitHub repository, site online on Vercel. Done when a pushed change shows on the live link.
- **2 Design system and topic template:** layout, navigation, level switch, mode switch; diagram, stepper animation, graph, quiz, flashcards, 3D viewer; three pilot topics. Done when all three use one template.
- **3 Version 1 for students:** search and subject menu, one full subject, progress and flashcards, test with 10 people.
- **4 Accounts and teacher mode:** login, roles, database security rules; quiz maker, class join code, live quiz, results; slide drafts from reviewed pages, lesson plans, resource library.
- **5 Researcher mode:** consent and ethics approval (apply early), optional in-page questions and data bank, study builder, Python analysis (descriptives, reliability, factor analysis, item response models once data allows), export with codebook.
- **6 Uploads and AI:** read PDFs and slides; drafts of summary, diagrams, flashcards and questions, each linked to its source page; measure accuracy before opening to others; choose a hosted AI service and limits.
- **7 Finish and launch:** remaining subjects, accessibility, speed and security checks, feedback button, usage counts, backups.

## What each audience gets

| Audience | Features |
| --- | --- |
| Everyone | Search, subject menu, mode switch, light and dark theme, laptop and phone, sources on every page |
| Student | Topic page with depth levels, diagrams, graphs, animations, 3D brain where location matters, experiments, flashcards, self-tests, progress map, videos, later uploads |
| Teacher | Teaching notes, slide drafts, quiz maker, join code, live quiz, class results, lesson plans, video and resource library |
| Researcher | Consent, optional in-page questions, study and question builder, filters, statistics, reliability and factor analysis, export |
| Admin (Lakshay) | Edit content, mark pages reviewed, manage teacher and researcher access |

Not part of this goal: AI-made videos, more languages, a mobile app.

## What a topic page contains

| Section | What the learner does |
| --- | --- |
| Try it first | Does a short task and sees the result |
| Understand | Short explanations in plain words |
| See it | Concept map, flowchart or animated model |
| Brain | 3D brain where it helps |
| Evidence | Key studies: method, findings, numbers, criticisms, full citations |
| Watch | Chosen videos and resources |
| Practise | Summary sheet, flashcards, short and long questions, self-test |
| Go deeper | Recent research, debates, Indian and cross-cultural views |

Levels were planned as Basic / Exam / Advanced. "Exam" may need a more general name now that the site is for everyone (open question). Every topic gets a diagram and a self-test; most get something to try.

## How the three modes connect

1. A student studies a topic.
2. Now and then an optional, ungraded, skippable question appears.
3. The answer is saved for research only if the student opted in.
4. It is stored without names, with a note of what the student had already read.
5. Teachers see class patterns. Researchers see the research dataset.

Learning works fully without sharing data. Research starts with adults only and needs institutional ethics approval. AI slides and questions are drafts that a teacher checks. Researcher findings can later update topic pages.

## Subjects (27, in 7 groups)

| Group | Subjects | Main interactive |
| --- | --- | --- |
| Foundations | Introduction to Psychology; Development of Psychological Thought; Indian Psychology; Cross-Cultural Psychology | History timeline, culture comparisons |
| Brain and cognition | Biopsychology; Cognitive Psychology; Child Psychology / ABA / Cognitive Neuroscience; Experimental Psychology | 3D brain atlas, lab experiments |
| Person and development | Developmental Aspects of Psychology; Psychology of Individual Differences; Emotional Intelligence | Lifespan journey, trait explorer |
| Social world | Social Psychology; Applied Social Psychology; Psychology and Media; Organizational Psychology; Forensic / Sports Psychology | Scenario simulations |
| Methods and measurement | Research Methods in Psychology; Psychological Testing and Assessment; Quantitative Data Analysis; Qualitative Data Analysis | Statistics, reliability and coding playgrounds |
| Health and disorders | Health Psychology; Understanding Psychological Disorders; Psychosocial Foundations of Psychopathology; Psychological Disorders (Advanced) | Animated pathways, fictional cases |
| Helping practice | Rehabilitation Psychology; Counseling Psychology; Vocational and Career Counseling | Branching practice conversations |

## Signature feature ideas

| Idea | What you do |
| --- | --- |
| Reliability lab | Change test length and noise; watch scores become stable or shaky |
| Build-a-scale studio | Write items, try them on clearly labelled simulated data, then real volunteers |
| Adaptive test | Questions get harder or easier; watch the estimate narrow |
| Meaning map | Explore test items and constructs; find duplicates with different names |
| Live class experiment | A class joins by code and the graph builds on screen |
| Researcher's dilemma | Make analysis choices and see the conclusion change |
| You versus the AI participant | Compare your answers with a model's on reworded dilemmas |
| Memory coach | Review topics just as you are likely to forget them |
| Item forecaster (experimental) | Flag questions that may read differently across groups |
| Later: AI tutor | Answers only from the lessons and says which one |

## Technology

In use now: Next.js 16, React 19, TypeScript, plain CSS, Vitest, self-hosted fonts.

Planned, not installed yet (add only when a task needs it):

| Part | Choice |
| --- | --- |
| Styling | Tailwind CSS was planned; the code uses plain CSS to keep the design. Decide before the code grows. |
| Animation / 3D | Motion; three.js with React Three Fiber |
| Diagrams / graphs | SVG, React Flow; Recharts |
| Content | MDX files checked with Zod (now `lib/topics.ts`) |
| Search | Pagefind (now `lib/search.ts`) |
| Database, login, files | Supabase |
| Experiments | jsPsych |
| Analysis | Python: FastAPI, pandas, SciPy, pingouin, factor_analyzer |
| AI | Ollama while developing |
| Hosting | Vercel |

Limits: a model on a Mac cannot serve visitors of the live site, so uploads need a hosted AI service that usually costs money. Supabase's free plan was 500 MB database, 1 GB files, pausing after a week idle; Vercel Hobby is free within limits (check its terms before commercial use). Verify both again when used.

## Planned content files and database

Topic file header: `title, subject, unit, levels, interactives, sources, status`.

| Group | Tables |
| --- | --- |
| People | users, roles, consents |
| Learning | quiz_attempts, flashcard_reviews, progress |
| Teaching | classes, class_members, quizzes, questions, live_sessions |
| Research | studies, items, responses (random research IDs) |
| Uploads | uploads, generated_items (linked to source page) |

Topic text stays in files; the database holds what people create or do.

## How one topic gets made

1. Lakshay sends the faculty slides for the topic (scope and terms; kept private).
2. Gather reliable sources to fill gaps.
3. Write in our own words with citations.
4. Add diagrams, interactions and questions.
5. Check against the slides; a teacher reviews if possible.

## Learning psychology in the design

| Principle | On the site |
| --- | --- |
| Cognitive load | Short sections, one idea at a time, detail on request |
| Multimedia and contiguity | Words sit beside the part of the diagram they explain |
| Coherence | Every animation teaches something |
| Retrieval practice | Frequent low-pressure questions |
| Spacing and interleaving | Topics return later, mixed with related ones |
| Worked examples | Show a solved case before asking the learner to try |

## Content licences

OpenStax Psychology 2e is widely listed as CC BY 4.0 (confirm before copying). Noba is CC BY-NC-SA (non-commercial, share alike). Link or embed videos; never re-upload. Do not copy textbook or slide text or figures without permission.

## Quality, privacy and risks

- Check facts and citations; run lint, tests and build; add Playwright click-through tests.
- Keyboard use, contrast, image descriptions, reduced motion; load 3D only when opened.
- Secrets in `.env.local`; database rules so people see only their own data.
- Research consent is separate from sign-up and can be withdrawn. Adults only. India's DPDP Rules require parental consent under 18, with those duties due from 13 May 2027.

| Risk | What we do |
| --- | --- |
| Too much content for one person | Core topics first, one subject at a time, ask others to review |
| Wrong information | Citations, "unreviewed" label, teacher review |
| Too many features at once | Start a phase when the one before is done |
| Copyright | Own words, licence checks |
| Semester load | Move dates, keep the order |
