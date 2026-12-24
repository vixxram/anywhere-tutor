# NuLekol

Online tutor-student platform (brand in `src/content/brand.ts`). Next.js 16 (App Router, server actions) + TypeScript + Tailwind 4, SQLite via `node:sqlite`, Claude via `@anthropic-ai/sdk`. See AGENTS.md: this Next.js version differs from older ones; read `node_modules/next/dist/docs/` before using an unfamiliar API.

## Product rules (from the coach interview)
- The tutor approves every piece of AI feedback before a student sees it. Do not add any path that releases AI output about a student's answer without tutor approval.
- The AI may use only the topic's course library. Never let a prompt invite outside legal knowledge; keep the citation checker on every AI output shown to anyone.
- English first; keep content in data, not hard-coded UI strings, so French can follow.

## Conventions
- Roles: owner, tutor, student. `requireUser("tutor")` also admits the owner. Course access: `courseIdsFor(user)` for lists, `canAccess`/`assertAccess(user, ref)` from `src/lib/scope.ts` on every detail page and server action.
- Course types (`src/content/course-types.ts`) hold all wording and AI instructions that differ by kind of teaching; never hard-code law-specific text in UI or prompts.
- Auth: `requireUser(role)` from `src/lib/auth.ts` at the top of every protected page AND every server action. Students may only read their own submissions (`getSubmission(id, { userId })`) and published/approved content (`forTutor: false`).
- Legal text lives in `src/content/legal.ts`; bump `LEGAL_VERSIONS` on any change so users re-accept.
- DB queries live in `src/lib/data.ts` and call `await connection()` first (sync driver; prevents build-time queries).
- Mutations are server actions in `src/app/actions.ts`; validate every FormData field.
- Models are chosen per task in `src/lib/ai.ts` (`modelFor`): Haiku 5.5 for the study helper, Sonnet 5.5 for marking, feedback and import, overridable by env (the owner asked for the low-cost setup). Structured outputs with Zod via `betaZodOutputFormat`. Log every call with `logUsage`.
- Check before committing: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Prof Lakaz (`src/content/steps/`, `src/lib/steps.ts`, `/parent/prof-lakaz`, `/student/prof-lakaz`, public `/prof-lakaz`): daily Maths, English and French sheets, Pre-primary to Grade 13. No AI: `engine.ts` makes each sheet from a seed and the server marks it from the same seed, so changing a maker or a unit changes sheets already done (only their review page; scores are stored). In content items "question|right|wrong|wrong" the first option is always the right one. Never import `content/steps/index.ts` or `engine.ts` from a client component (types only): it holds the whole syllabus. Term dates and holidays are in `calendar.ts`; update them when the Ministry publishes a new year. From Grade 6 (`ACTIVITY_FROM` in `engine.ts`) sheets include tablet activities (question kinds `match` and `sort`, `components/steps/activities.tsx`); below it parents can print activity packs (`pack.ts`, `components/steps/pack.tsx`, Print tab). A new question kind needs: marking in `mark.ts`, the screen, the paper layout (`paper.tsx`) and the parent's review page. Abacus is a fourth subject with its own 4 levels (`ABACUS_LEVELS`; use `levelName(subject, level)`, `levelsOf`, `lastLevel`, never `LEVELS[level]` for a track): `content/steps/abacus/make.ts` sorts every bead move by the rule it needs (beads, small friend, big friend, both) so a unit only asks for moves already taught; question kind `beads` and fields `col`, `flash`, `tool` are drawn by `components/steps/abacus.tsx` and `abacus-frame.tsx`. Its level check starts at Level 1 whatever the grade. Do not use abacus school brand names on the site.
