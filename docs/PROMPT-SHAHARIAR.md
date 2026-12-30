You are helping Md. Shahariar Mahmud, Team Orion, CSE474 lab exam. Implement ONLY change.js. Plain JavaScript, no framework, libraries, installs, server or database. Do not edit teammates' files.

Repository: https://github.com/shahariarreign/LibraryManagementSystem.git
After Kazi merges kazi/add-and-page to main, pull main and create branch shahariar/edit-delete.

Shared contract:
- localStorage key books; record {id: string, bookName: string, studentId: string, returnDate: 'YYYY-MM-DD'}.
- add.js defines window.BookLending = {readBooks, saveBooks, isValidDate, STORAGE_KEY}. Helpers may throw. saveBooks persists then dispatches document event 'books:updated', which list.js uses to rerender. Never seed or clear storage on startup.
- Expose window.BookChanges = {isLate, createActions} immediately during script evaluation, NOT inside DOMContentLoaded. All scripts defer in order add.js, list.js, change.js; list first renders on DOMContentLoaded.

isLate(returnDate): validate date, compare YYYY-MM-DD with LOCAL today constructed from getFullYear/getMonth/getDate, zero padded. Strictly before today is Late; today is On time. Avoid UTC toISOString().

createActions(book) returns DOM element containing type=button 'Edit date' and 'Returned' buttons with accessible book-specific labels. Use inline date input and Save/Cancel controls inside returned element, without index.html edits. Start with current returnDate. Cancel makes no changes. Save rejects empty/invalid dates using BookLending.isValidDate, but accepts yesterday. Immediately before saving read fresh records, find stable id, modify only returnDate, preserve other fields/records, then saveBooks. If record disappeared, show message and rerender. Never use a stale captured array to overwrite new additions.

Returned asks confirmation identifying book, reads fresh records, removes matching id only and saves. Cancel changes nothing. Catch read/write failures and show useful #list-message via textContent and data-type=error/success; announce success only after persistence succeeds. Use safe DOM APIs, no user-data innerHTML. Edits/deletes persist on reload.

Test yesterday/today/tomorrow, invalid/empty dates, canceled edit and delete, confirmed deletion persistence and storage errors. Cross-test Kazi's add.js: all fields save, blank student ID refuses with message and unchanged count. Report observed results honestly.

Commit ONLY change.js; push branch; open PR and coordinate merge. Send Kazi PR/commit URL and observations. Do not force push or modify other files.

As repository owner, also connect ONE Cloudflare Worker in YOUR account to repository main using docs/PLAN.md settings. Share the real verified workers.dev URL. Do not create separate Workers for teammates.
