# Deploying NuLekol

The pilot runs on Hostinger web hosting as a Node.js app, on the plan that already
hosts the other sites. No extra cost. The database stays SQLite for the pilot; move to
Postgres only when there are several tutors or more than one server.

## Settings

| Setting | Value |
| --- | --- |
| App type | Next.js |
| Node.js | 24 (needs 22.13 or later for `node:sqlite`) |
| Build script | `build` |
| Output directory | `.next` |
| Package manager | npm |

## Environment variables

Set these in hPanel → Websites → the site → Node.js → Environment variables, then redeploy.

| Name | What it is |
| --- | --- |
| `DATA_DIR` | **Required on Hostinger.** A folder outside the deployed release, e.g. `/home/<user>/anywhere-tutor-data`. Each deploy goes into a new release folder, so without this every redeploy starts with an empty database. |
| `ANTHROPIC_API_KEY` | The Claude API key. Set it only in hPanel, never in the repo or in chat. Without it the AI runs in demo mode. |
| `TUTOR_INVITE_CODE` | Code the tutor types at sign-up to get a tutor account. |
| `STUDENT_SIGNUP_CODE` | Code students type at sign-up. Always set it in production, or anyone can sign up. |
| `HELPER_DAILY_LIMIT` | Optional, study-helper questions per student per day (default 30). |
| `VIS_FRENCH_ROSTER_URL` | Optional, for the VIS French calls page: the VIS portal's endpoint (use its `https` address). |
| `VIS_FRENCH_ROSTER_KEY` | Optional, same page: the secret shared with the VIS portal. Set it only in hPanel. |
| `VIS_FRENCH_COACH_EMAIL` | Optional, same page: the email of the coach's tutor account on NuLekol (comma-separated if more than one). |

The VIS French calls page (`/tutor/vis-french`) exists only when all three `VIS_FRENCH_` variables
are set. Create the coach's tutor account before setting `VIS_FRENCH_COACH_EMAIL`: sign-up does not
verify email addresses, so anyone with the tutor code could otherwise register that address first.

Never set `SEED_DEMO_USERS` in production.

## Deploying a new version

From an uploaded archive of the repo (without `node_modules`, `.next` and `data`), or
from Git once the GitHub account is connected in hPanel (Websites → the site → GitHub),
so each push to `main` redeploys.

## Backups

Everything lives in `DATA_DIR`: `app.db` (users, answers, feedback, consents) and
`uploads/`.

- The app writes a snapshot of the database every day to `DATA_DIR/backups/app-YYYY-MM-DD.db`
  (on start if the newest is over a day old, then checked hourly) and keeps the last 14
  (`BACKUP_KEEP_DAYS` to change, `BACKUPS=off` to disable).
- Hostinger's own account backups include the home folder, so they also hold `DATA_DIR`.
- To restore: stop the app in hPanel, copy a snapshot over `DATA_DIR/app.db`, start it again.

## Health check

`/api/health` returns `{"ok":true,"ai":"live"|"demo","lastBackup":...}` with status 200,
or 503 if the database does not answer. Point an uptime monitor at it. `"ai":"demo"` means
`ANTHROPIC_API_KEY` is missing.

## Before real students sign up

The privacy policy and terms in `src/content/legal.ts` are drafts with placeholders.
A Mauritian lawyer must review them first, and the Data Protection Office registration
must be done.
