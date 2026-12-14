# Deploying Anywhere Tutor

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

Never set `SEED_DEMO_USERS` in production.

## Deploying a new version

From an uploaded archive of the repo (without `node_modules`, `.next` and `data`), or
from Git once the GitHub account is connected in hPanel (Websites → the site → GitHub),
so each push to `main` redeploys.

## Backups

Everything lives in `DATA_DIR`: `app.db` (users, answers, feedback, consents) and
`uploads/`. Hostinger's daily backups include the home folder; download a copy of
`DATA_DIR` before big changes.

## Before real students sign up

The privacy policy and terms in `src/content/legal.ts` are drafts with placeholders.
A Mauritian lawyer must review them first, and the Data Protection Office registration
must be done.
