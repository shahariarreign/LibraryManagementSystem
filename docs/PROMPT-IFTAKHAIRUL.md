You are helping Iftakhairul Islam Chowdhury, Team Orion, CSE474 lab exam. Implement ONLY list.js. Plain JavaScript, no framework, libraries, installs, server or database. Do not edit teammates' files.

Repository: https://github.com/shahariarreign/LibraryManagementSystem.git
After Kazi merges kazi/add-and-page to main, pull main and create branch iftakhairul/list-search.

Shared contract:
- localStorage key books; record {id: string, bookName: string, studentId: string, returnDate: 'YYYY-MM-DD'}.
- add.js defines window.BookLending = {readBooks, saveBooks, isValidDate, STORAGE_KEY}. Catch storage/data errors; never seed or clear data on startup. saveBooks persists and dispatches document event 'books:updated'.
- HTML: #search-input, tbody#book-list, p#list-message. Five table columns: Book, Student ID, Return date, Status, Actions.
- change.js defines window.BookChanges = {isLate(returnDate), createActions(book)}. createActions returns a DOM element of controls.
- Scripts use defer in order add.js, list.js, change.js. Register DOMContentLoaded for first render, so BookChanges exists then. Do not access it at top level.

Implement renderBooks and expose window.renderBooks. Read fresh records; filter by trimmed case-insensitive partial bookName. Render all five cells using createElement/textContent, never innerHTML with user data. Status uses BookChanges.isLate: 'Late' (.status-late) or 'On time' (.status-current). Append BookChanges.createActions(book) in actions cell. Show colspan=5 empty message 'No books lent yet.' or 'No matching books.' Show count in #list-message. Catch errors and clear stale rows, report error without overwriting storage.

Listen to search input 'input', document 'books:updated', window 'storage' when key is books or null. Preserve current search after edits/deletes/adds. Optionally refresh periodically for midnight rollover.

Test empty state, immediate appearance after add, partial/case-insensitive search, clearing search, no matches, and literal HTML-like book names. Cross-test change.js after integration: yesterday becomes Late, deletion survives reload. Record actual observations, not assumed passes.

Commit ONLY list.js; push branch; open PR to main and coordinate merge with Kazi. Send PR/commit URL and observed tests. Never force push or edit other assigned files.
