# Team Orion delivery plan

## Stack and owners

Use mandated HTML/CSS/plain JavaScript, localStorage, one page and four application files. Next.js conflicts with explicit exam rules. Each owner writes their assigned files on their own branch and submits their own commit/PR URL.

| Owner | Responsibility | Branch | Cross-test |
|---|---|---|---|
| Kazi Azmainur Rahman, Part 3 PM | add.js, index.html, integration, PM decision/test/closing fields | kazi/add-and-page | list.js |
| Iftakhairul Islam Chowdhury | list.js, display and search | iftakhairul/list-search | change.js |
| Md. Shahariar Mahmud, repository owner | change.js, edit/delete/Late; connect Worker in his account | shahariar/edit-delete | add.js |

Copy the two PROMPT files to the respective teammates. They contain exact implementation contracts. Kazi should merge the shared contract first so others can pull it.

## Architecture

Storage key books, JSON array of {id, bookName, studentId, returnDate}. IDs are strings, dates valid YYYY-MM-DD. localStorage is per browser/profile/site origin; there is no shared online database or cross-device synchronization.

add.js exports window.BookLending = {readBooks, saveBooks, isValidDate, STORAGE_KEY}. saveBooks persists then dispatches document event books:updated. Read/write errors are reported without erasing stored data. Every edit/delete reads fresh storage and finds stable id.

Defer script order add.js -> list.js -> change.js. list.js first renders at DOMContentLoaded. change.js exports window.BookChanges = {isLate, createActions} immediately. list.js exports window.renderBooks and listens to input, books:updated and storage events.

DOM: #lend-form, #book-name, #student-id, #return-date, #form-message, #search-input, tbody#book-list, #list-message. Table columns Book / Student ID / Return date / Status / Actions. Render saved text with textContent. A date before local today is Late; today is On time.

## Time plan (exam minutes)

Minute 70 page deadline has already passed: report actual lateness, never backdate.

| Target | Work |
|---|---|
| Immediately, approx. 77–80 | Kazi publishes shared files; teammates pull and implement simultaneously; Shahariar starts Worker connection. |
| 80 | Read real sponsor change request and fill decision fields. |
| 80–90 | Each owner finishes module, checks it, commits and pushes their branch. |
| 90–95 | Merge contract first, then list/change. Pull integrated main; respective owners fix defects. |
| 95–100 | Run five acceptance checks and assigned cross-tests. |
| 100–105 | Verify Git-connected Worker deployment and repeat checks on workers.dev. |
| 105–110 | Submit actual commit/PR links, real live URL, observations, and closing fields. |

Drop optional sorting/filters/cosmetics if time shrinks; preserve five required checks. Missing modules mean incomplete delivery.

## Git workflow

Repository: https://github.com/shahariarreign/LibraryManagementSystem.git

Kazi commits/pushes kazi/add-and-page and opens PR to main. Merge contract first. Each teammate clones repo, runs git switch main, git pull --ff-only origin main, then git switch -c their assigned branch. Edit ONLY assigned file, git add that file, git commit, git push -u origin their-branch, open PR, coordinate merge. Pull main afterward. Never force push or use someone else's contribution URL as your own.

## Worker deployment (Shahariar's account)

Use Cloudflare Workers Git integration, repository above, production branch main, repository root, Worker name team-orion-book-lending. One Worker for the team. App has no installation or build requirements; Cloudflare deployment infrastructure supplies Wrangler.

Build command:

```sh
mkdir -p public && cp index.html add.js list.js change.js public/
```

Deploy command: `npx wrangler deploy`. wrangler.jsonc uses assets directory ./public; generated public is ignored. Missing modules deliberately fail packaging; merge both before final deployment. Only application files are copied, not PM documents. Connect Git so every push to main deploys. Open actual workers.dev URL, inspect deployment success and test there. Localhost/file data does not transfer to this origin. Submit verified URL only. If Git/Cloudflare fails, use exam's permitted paste fallback and record online delivery incomplete.

Official references: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/ and https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/

## Acceptance tests: procedures, not claimed passes

| Check | Procedure / expected observation | Tester |
|---|---|---|
| 1 | Add Database System Concepts, student 00123, tomorrow. Exact row appears and survives reload. | Kazi |
| 2 | Submit empty, then spaces-only student ID. Required-ID message appears; no additional record. | Shahariar |
| 3 | Add a different book, search base then BASE: matching titles only. Clear search: all return. | Kazi |
| 4 | Edit return date to yesterday: Late. Today/tomorrow: On time. Reload retains date. | Iftakhairul |
| 5 | Confirm Returned for one record, reload: absent, others preserved. Cancel removes nothing. | Iftakhairul |

Record actual visible messages/rows in What happened, select Pass/Fail only after execution, and name actual tester. Also check literal HTML-like book names, no matches, cancel editing and storage failure if time permits. Do not delete real data for tests. Full acceptance remains pending until both teammate files exist.

## PM sponsor change decision

Actual minute-80 request has not been provided. Do not invent it. Complete against real request:

- Scope: exact added/removed behavior and acceptance check.
- Time: extra minutes, work displaced, effect on minute-105 deployment and minute-110 submission.
- Cost: actual incremental effort/spending; distinguish full-project developer-days from exam minutes.
- New risk: concrete failure, likelihood/impact, mitigation, owner.
- Decision/reason: accept essential work only if implementable and testable in time; otherwise defer optional work with a clear reason.

## Full-project cost and schedule reconciliation

Original critical path A-B-D-E-G = 12 days. Shortening D from 3 to 2 yields 11 days if work can be parallelized. Original work 17 developer-days × ৳12,000 + ৳16,000 = ৳220,000. Contingency 30% × ৳20,000 + 20% × ৳20,000 = ৳10,000; baseline ৳230,000. Recorded Part 2 decision adds one developer-day: revised estimate ৳232,000, baseline ৳242,000. Two people working two full days on D consume four developer-days instead of three; validate actual effort assumption. Reduced duration alone does not establish extra cost.

## Closing fields

Delivered: verified features, merged contribution URLs, confirmed Worker URL.
Not delivered: remaining requirements and any failed tests/deployment.
Changed from plan: actual late page delivery, real sponsor decision, factual changes.
Lesson: agree storage/DOM/event contracts before parallel coding and integrate early.

Preparation status: Kazi's page/form authored; list.js/change.js and browser/end-to-end verification pending. No live deployment or full acceptance pass claimed.
