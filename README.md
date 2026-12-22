# NuLekol

NuLekol ("our school" in Mauritian Creole) is an online tutor-student platform. Tutors run their courses on it (Bar exam preparation, high school tuition, language coaching, professional programmes such as ACCA): their notes, exam-style practice, and feedback that AI drafts and the tutor approves before students see it. The code and repository still use the working name `anywhere-tutor`.

The pilot MVP described in the build strategy. It is seeded with one topic from the coach's Criminal Procedure notes (Criminal Investigation and Arrest).

## Three views

- **Owner** (`/owner`): the business. Every course with its type, tutor, join code, learners, activity, answers waiting, fees received and overdue, and AI cost; create and edit courses, assign tutors, make someone a tutor, issue password reset links. The owner can also open the tutor view for any course.
- **Tutor** (`/tutor`): "Today" shows answers waiting, the tutor's courses and recent releases; content, mock exams, learners and fees are per course (switch with the course tabs).
- **Learner** (`/student`): feedback ready, answers with the tutor, mocks available and the next instalment at a glance, then each course they are in with its topics and progress; join another course with its code.

## Course types

`src/content/course-types.ts` defines Bar exam preparation, school tuition, language coaching and professional exams (ACCA and similar). Each sets the wording learners see (candidate / student / learner, topic / chapter / unit), the three question levels, exam guidance, the mark hint, mock defaults, and the AI's context, accuracy rules and marking focus. The case-name citation checker runs only for law courses. A new kind of teaching is a new entry in that file.

Tutors see the courses assigned to them plus unassigned ones; learners see only courses they are enrolled in. Every page and server action checks this (`src/lib/scope.ts`).

## What works

**Accounts**
- Sign-up and sign-in with email and password (scrypt-hashed, 30-day httpOnly session cookie).
- Learners sign up with their course's join code (set by the owner; `STUDENT_SIGNUP_CODE` still opens the first course). Tutors sign up with `TUTOR_INVITE_CODE`, the owner with `OWNER_INVITE_CODE`. On the server, `npm run set-role <email> owner` makes an existing account the owner.
- Sign-up requires ticking the privacy policy and the terms; the accepted version and time are stored. When a document's version changes, users must accept it again before continuing.
- Students only see published topics, approved questions and their own answers. Every server action checks the user's role.
- Sign-in protection: after 5 wrong passwords for an email, sign-in for it pauses for 15 minutes.
- Password reset without email: a student asks on "Forgot your password?", the tutor sees the request on the Students page and makes a one-time link (valid 24 hours) to send on WhatsApp. Using it signs the student out everywhere. For the tutor's own account, run `npm run reset-link <email>` on the server. Links use `APP_URL` if set, else the request's host.

**Fees (recorded by hand; no online payment yet)**
- The tutor sets the whole-course fee, the number of monthly instalments and the first due date. Each student gets a schedule (at sign-up, or with "Create schedules" for students who joined earlier); amounts add up exactly.
- The tutor marks instalments paid (with a reference such as a Juice or bank transfer number), waives or undoes them, and sees received, overdue and outstanding totals. Students see their own schedule.
- The tables (`courses`, `enrolments`, `instalments` with `provider`/`provider_ref`) are ready for a payment portal to fill in later.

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
- Past papers: upload a past Bar paper PDF. Claude copies each question word for word, files it under the topic it tests (or "Past paper questions to sort"), and drafts a model answer outline from that topic's notes, listing what the notes don't cover. All questions are drafts; one click turns the paper into a draft mock.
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

Online payment portal (card/mobile money), the .mu domain, password reset by email (needs an email provider), automatic Zoom import (recordings are linked and transcripts uploaded by hand for now), fetching past papers straight from the Supreme Court website, French.

## Classes, quizzes, noticeboard, study plan, reminders and payments

- **Attendance:** tutors schedule live classes per classroom (weekly repeats), take a register (present, late, absent, excused). Learners who open the live class from the app during the class are marked present automatically.
- **Quick quizzes:** multiple choice, written by the tutor with an answer key; marked instantly, no automated marking involved. Tutors see first-try and best scores and how many got each question right.
- **Noticeboard:** per course, optionally per classroom. Learners ask, tutors answer and post pinned notices.
- **Study plan:** counts down to the exam date (set by the tutor on Content, changeable by each learner) and spreads uncovered topics over the remaining weeks, keeping revision weeks at the end.
- **Reminders:** stored in `notifications`, shown behind the bell. Every 10 minutes (`src/lib/notify.ts`) the server creates class reminders (24 h before), fee reminders (3 days before due, then weekly while overdue, up to 4 times), then sends pending ones by email (`SMTP_*`) and WhatsApp (`WHATSAPP_*`) when configured. Events (feedback released, notes/materials/quizzes published, noticeboard posts, payments) create reminders at once.
- **Payments:** `src/lib/payments.ts`, Peach Payments Hosted Checkout. The return page and webhook never trust the payload; they ask Peach for the checkout status. Open payments are re-checked every 15 minutes. Every paid instalment (online or by hand) gets a receipt at `/receipts/[id]`.
- **Install as an app:** `src/app/manifest.ts`, icons in `public/icons`, `public/sw.js` (offline page only; pages are never cached).

## VIS French calls

`/tutor/vis-french` shows the coach and the owner who has paid for each monthly batch of French calls run with Vikesh Immigration Services. The list is read live from the VIS portal on each page load (`src/lib/vis-roster.ts`) and is never stored, cached, logged or sent to the AI. It is off unless the three `VIS_FRENCH_` variables are set (see DEPLOY.md). After `npm run build`, `npm run test:vis` checks access, every kind of answer from the portal and that the key never reaches the browser, against a mock portal.

## Classrooms, materials and photo uploads

- **Classrooms** (`/tutor/classrooms`): groups inside a course, each with a schedule, a live class link and its own join code. Signing up (or joining) with a classroom code enrols the student in the course and puts them in that classroom. A student is in at most one classroom per course.
- **Materials** (`/tutor/materials`, `/student/materials`): files tutors share with the whole course or one classroom, optionally linked to a topic. *View only* files are served inline by `/api/materials/[id]` and shown in the viewer without a download button (this stops the easy route, not screenshots); *downloadable* files can be saved. Word, PowerPoint and Excel are always downloadable.
- **Building notes from photos**: notes, a syllabus and past papers can be uploaded as a PDF or as phone photos (straightened and resized with `sharp`). A syllabus becomes one draft topic per unit with its learning outcomes as section headings. On a topic, "Add a section from photos" transcribes a few pages for the tutor to check before it is added.
- **Scanner** (`/student/scans`, `/tutor/scans`): photograph pages with the live camera or from photos. In the browser (`src/components/scanner.tsx`) each page's edges are found automatically (adjustable by dragging four corners), the page is straightened, turned and cleaned up (shadows removed, paper whitened, or black and white); the server (`src/lib/scan-files.ts`) re-checks each page with `sharp` and builds one PDF. Learners scan written work or notes, keep them private or share them with their tutor, and can ask for feedback (`SCAN_DAILY_LIMIT` per 24 h, default 10). Tutors scan a learner's script (with an optional first marking) or a handout for the whole course or a classroom, which is saved as a PDF material. Feedback follows the answer rule: the first marking (`reviewScan` in `ai.ts`, model task `scan`) reads the pages against the topic's library only, with the citation check, and the learner sees only what the tutor edits and sends. Files are served by `/api/scans/[id]`; a learner's private scan is hidden from every staff account.
- **Owner dashboard** (`/owner`): learning performance (active learners, marks, feedback turnaround, weekly answers, learners gone quiet), tutors, classrooms, courses, fees and AI cost.
