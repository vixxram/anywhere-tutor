# Anywhere Tutor

Bar exam preparation for Mauritian law graduates: the tutor's notes, exam-style practice, and feedback that AI drafts and the tutor approves before students see it.

The pilot MVP described in the build strategy. It is seeded with one topic from the coach's Criminal Procedure notes (Criminal Investigation and Arrest).

## What works

**Accounts**
- Sign-up and sign-in with email and password (scrypt-hashed, 30-day httpOnly session cookie).
- Students sign up with the course code (`STUDENT_SIGNUP_CODE`); the tutor signs up with `TUTOR_INVITE_CODE`.
- Sign-up requires ticking the privacy policy and the terms; the accepted version and time are stored. When a document's version changes, users must accept it again before continuing.
- Students only see published topics, approved questions and their own answers. Every server action checks the user's role.

**Billing-ready data model (no payments yet)**
- `courses` (fee, currency MUR, number of instalments), `enrolments` (fee plan copied at enrolment) and `instalments` (one row per monthly instalment, owed whether or not the student attends). Nothing charges money yet.

**Students**
- Course hub: the topic's notes in ten subtopics, its 29 authorities, and practice questions at three levels (recall, scenario, exam-style).
- Answer a question and submit it to the tutor.
- Study helper: asks Claude about the topic; answers come only from the course library, with any case not in the library flagged.
- See feedback, a corrected answer and the tutor's mark once the tutor releases them.
- Mock exams: sit a timed paper (e.g. answer 4 of 6 in 180 minutes). A countdown runs from the server-set deadline, answers are saved in the browser as the student types, the paper hands itself in when time runs out, and anything sent more than 2 minutes late is flagged.
- Class recordings on each topic: a link to the video and the transcript.
- Progress page: answers written, tutor marks per topic, and topics to focus on (average below 50 or not yet attempted).

**Tutor**
- Upload a topic's notes as a PDF (scanned is fine, up to 25 MB). Claude transcribes it into sections, lists every case and statute, drafts practice questions with model-answer outlines, and lists inconsistencies to check. The result is a draft topic.
- Edit the topic, each section and each question; approve questions; publish or unpublish the topic.
- Marking queue with three pilot measures: answers waiting, average minutes per script, and how many AI drafts were released without edits.
- AI first marking against the model-answer outline: issues found, partial or missed; authorities used well or badly; a provisional grade.
- Citation check: any case the student cites that is not in the course library is flagged (the seeded sample answer cites an invented "R v Smith" to show this).
- Mock papers: build a paper from any questions in the course (draft questions stay out of open practice, so they can be kept for mocks), set the time and the number to answer, publish. Mock answers go into the same marking queue, labelled with the paper.
- Class recordings: add a recording link and a transcript (upload Zoom's .vtt captions file, or paste text). Transcripts marked "Use for AI" become part of the topic's library for the study helper, the marking and the citation checker.
- Students page: each student's answers, marks, mocks sat and last activity.
- AI cost estimate for the month on the dashboard, from the token usage of every call.
- The marking loop: start review (starts the timer), write a few words of notes, have Claude turn them into formal feedback and a corrected answer, edit, then approve and release.

## Run it

Needs Node 22.13 or later (uses the built-in `node:sqlite`).

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY, TUTOR_INVITE_CODE, STUDENT_SIGNUP_CODE
npm run dev
```

Open http://localhost:3000. The database is created and seeded on first request in `data/app.db`; uploaded PDFs go to `data/uploads/`. Delete `data/app.db` to reset. For quick local testing, set `SEED_DEMO_USERS=1` before the database is created to get `tutor@example.com` and `student@example.com` (password `demo-password`).

## Legal documents

`src/content/legal.ts` holds **draft** privacy policy and terms (Data Protection Act 2017, AI processing by Anthropic outside Mauritius, whole-course fee in monthly instalments regardless of attendance). They have placeholders in [square brackets] and must be reviewed by a Mauritian lawyer before real students sign up. Bump the version string when the text changes.

## How the AI is kept accurate

- Every request carries the topic's closed library (notes + authorities) in the system prompt, with rules to use nothing else and to say "not covered" rather than guess.
- Outputs are structured (Zod schemas), so marking always lists every outline issue.
- `src/lib/citations.ts` scans answers and AI output for "X v Y" case names and flags anything not in the library.
- Nothing the AI writes about a student's answer reaches the student until the tutor approves it.
- Case names said in a class transcript count as "in the library" for the citation checker, labelled as such.

## AI models and cost

The default is the low-cost setup:

| Task | Default model | Why |
| --- | --- | --- |
| Study helper (students, high volume) | `claude-haiku-5-5` | Cheapest; answers short questions from the notes |
| First marking, feedback drafts, PDF import (tutor) | `claude-sonnet-5-5` | Better legal reasoning, still half the price of Opus; the tutor reviews all of it |

Switch any task with an environment variable: `AI_MODEL` (all tasks), or `AI_MODEL_HELPER`, `AI_MODEL_MARKING`, `AI_MODEL_FEEDBACK`, `AI_MODEL_IMPORT`, e.g. `AI_MODEL_MARKING=claude-opus-5-5` if marking quality needs a lift.

Cost controls: output caps per request (4k tokens for the helper, 12k for marking and feedback), prompt caching of the topic library, class transcripts capped at about 50k tokens per request (most recent classes first), and a limit of `HELPER_DAILY_LIMIT` study helper questions per student per 24 hours (default 30). Sonnet uses server-side refusal fallback; Haiku has none, so a refusal there shows an error.

## Code map

| Path | What it is |
| --- | --- |
| `src/content/criminal-investigation.ts` | Seed content from the coach's notes: subtopics, authorities, questions, a sample answer |
| `src/lib/db.ts` | SQLite schema and seeding (plain SQL, portable to Postgres/Supabase) |
| `src/lib/data.ts` | Read queries |
| `src/lib/ai.ts` | Claude calls: first marking, notes to feedback, study helper, demo-mode fallbacks |
| `src/lib/citations.ts` | Citation checker |
| `src/app/actions.ts` | Server actions for submit, marking, review and release |
| `src/app/student/*`, `src/app/tutor/*` | Pages |

## Not built yet

Payment portal (instalment schedule generation, card/mobile payments), the .mu domain and hosting, password reset by email, sign-in rate limiting, automatic Zoom import (recordings are linked and transcripts uploaded by hand for now), past-paper import, French.
