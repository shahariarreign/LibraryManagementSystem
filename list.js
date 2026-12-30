(() => {
  "use strict";

  const { readBooks } = window.BookLending;
  const searchInput = document.getElementById("search-input");
  const bookList = document.getElementById("book-list");
  const message = document.getElementById("list-message");

  function showMessage(text, type = "info") {
    message.dataset.type = type;
    message.textContent = text;
  }

  function addEmptyState(text) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.className = "empty-state";
    cell.textContent = text;
    row.append(cell);
    bookList.append(row);
  }

  function renderBooks() {
    bookList.replaceChildren();

    try {
      const books = readBooks();
      const query = searchInput.value.trim().toLowerCase();
      const matches = books.filter(book =>
        book.bookName.toLowerCase().includes(query)
      );

      if (matches.length === 0) {
        addEmptyState(books.length === 0 ? "No books lent yet." : "No matching books.");
      }

      for (const book of matches) {
        const row = document.createElement("tr");
        const bookCell = document.createElement("td");
        const studentCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const statusCell = document.createElement("td");
        const actionsCell = document.createElement("td");

        bookCell.textContent = book.bookName;
        studentCell.textContent = book.studentId;
        dateCell.textContent = book.returnDate;

        if (window.BookChanges.isLate(book.returnDate)) {
          statusCell.textContent = "Late";
          statusCell.className = "status-late";
        } else {
          statusCell.textContent = "On time";
          statusCell.className = "status-current";
        }

        actionsCell.append(window.BookChanges.createActions(book));
        row.append(bookCell, studentCell, dateCell, statusCell, actionsCell);
        bookList.append(row);
      }

      const count = matches.length;
      showMessage(
        query
          ? `Showing ${count} matching ${count === 1 ? "book" : "books"}.`
          : `Showing ${count} lent ${count === 1 ? "book" : "books"}.`,
        "info"
      );
    } catch (error) {
      bookList.replaceChildren();
      showMessage(`Could not load the book list. Check browser storage and saved data. ${error.message}`, "error");
    }
  }

  window.renderBooks = renderBooks;
  searchInput.addEventListener("input", renderBooks);
  document.addEventListener("books:updated", renderBooks);
  window.addEventListener("storage", event => {
    if (event.key === "books" || event.key === null) renderBooks();
  });
  document.addEventListener("DOMContentLoaded", renderBooks);
})();
