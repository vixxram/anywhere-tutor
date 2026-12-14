# Anywhere Tutor

Bar exam preparation for Mauritian law graduates: the tutor's notes, exam-style practice, and feedback that AI drafts and the tutor approves before students see it.

This is the first slice of the pilot MVP described in the build strategy. It covers one topic from the coach's Criminal Procedure notes (Criminal Investigation and Arrest) end to end.

## What works

**Students**
- Course hub: the topic's notes in ten subtopics, its 29 authorities, and practice questions at three levels (recall, scenario, exam-style).
- Answer a question and submit it to the tutor.
- Study helper: asks Claude about the topic; answers come only from the course library, with any case not in the library flagged.
- See feedback and a corrected answer once the tutor releases them.

**Tutor**
- Marking queue with three pilot measures: answers waiting, average minutes per script, and how many AI drafts were released without edits.
- AI first marking against the model-answer outline: issues found, partial or missed; authorities used well or badly; a provisional grade.
- Citation check: any case the student cites that is not in the course library is flagged (the seeded sample answer cites an invented "R v Smith" to show this).
- The marking loop: start review (starts the timer), write a few words of notes, have Claude turn them into formal feedback and a corrected answer, edit, then approve and release.

## Run it

Needs Node 22.13 or later (uses the built-in `node:sqlite`).

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY for real AI; leave empty for demo mode
npm run dev
```

Open http://localhost:3000. The database is created and seeded on first request in `data/app.db`. Delete that file to reset.

## How the AI is kept accurate

- Every request carries the topic's closed library (notes + authorities) in the system prompt, with rules to use nothing else and to say "not covered" rather than guess.
- Outputs are structured (Zod schemas), so marking always lists every outline issue.
- `src/lib/citations.ts` scans answers and AI output for "X v Y" case names and flags anything not in the library.
- Nothing the AI writes about a student's answer reaches the student until the tutor approves it.
- Model: `claude-opus-5-5`, with server-side refusal fallback enabled.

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

Accounts and roles (every action is open; see the note in `actions.ts`), PDF upload and OCR of new notes, Zoom recordings and transcripts, timed 4-of-6 mock papers, past-paper import, French, payments, hosting.
