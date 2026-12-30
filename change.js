// list.js: append createBookActions(book) to each row's actions cell.
// Alternatively, call isLate(book.returnDate), editBook(book.id) and deleteBook(book.id).
function isLate(returnDate) {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${now.getFullYear()}-${month}-${day}`;
  // HTML date inputs use YYYY-MM-DD. A book due today is still on time.
  return Boolean(returnDate && returnDate < today);
}

function changeLoan(id, update) {
  try {
    const books = JSON.parse(localStorage.getItem("books") || "[]");
    const index = books.findIndex(book => book.id != null && String(book.id) === String(id));
    if (index === -1) {
      alert("This loan was not found. Please refresh the page.");
      return false;
    }
    if (!update(books, index)) return false;
    localStorage.setItem("books", JSON.stringify(books));
  } catch {
    alert("Could not read or save the book list. Check your browser storage.");
    return false;
  }

  if (typeof renderBooks === "function") renderBooks();
  else window.location.reload();
  return true;
}

function editBook(id, newDate) {
  return changeLoan(id, (books, index) => {
    const book = books[index];
    const date = newDate ?? prompt("New return date (YYYY-MM-DD)", book.returnDate);
    if (date === null) return false;
    const parsed = new Date(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith("0000") ||
        Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
      alert("Enter a valid return date in YYYY-MM-DD format.");
      return false;
    }
    book.returnDate = date;
    return true;
  });
}

function deleteBook(id) {
  return changeLoan(id, (books, index) => {
    const book = books[index];
    if (!confirm(`Remove "${book.bookName}" returned by ${book.studentId}?`)) return false;
    books.splice(index, 1);
    return true;
  });
}

function createBookActions(book) {
  const actions = document.createElement("span");
  if (isLate(book.returnDate)) {
    const badge = document.createElement("strong");
    badge.textContent = "Late";
    badge.style.color = "#b91c1c";
    actions.append(badge, " ");
  }
  function addButton(label, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", onClick);
    actions.append(button, " ");
  }
  addButton("Edit date", () => editBook(book.id));
  addButton("Delete", () => deleteBook(book.id));
  return actions;
}
