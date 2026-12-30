(() => {
  "use strict";
  const { readBooks, saveBooks, isValidDate } = window.BookLending;
  const message = document.getElementById("list-message");

  function report(text, type = "error") {
    message.dataset.type = type;
    message.textContent = text;
  }

  function isLate(returnDate) {
    if (!isValidDate(returnDate)) return false;
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return returnDate < `${now.getFullYear()}-${month}-${day}`;
  }

  // Read again after editing so newer loans are preserved.
  function update(id, change, success) {
    try {
      const books = readBooks();
      const index = books.findIndex(book => book.id === id);
      if (index === -1) {
        window.renderBooks?.();
        report("This loan is no longer in the list.");
        return;
      }
      change(books, index);
      saveBooks(books);
      report(success, "success");
    } catch (error) {
      report(`Could not update the loan. Check browser storage. ${error.message}`);
    }
  }

  function createActions(book) {
    const actions = document.createElement("div");
    const label = `${book.bookName} for ${book.studentId}`;

    function button(text, handler) {
      const control = document.createElement("button");
      control.type = "button";
      control.textContent = text;
      control.setAttribute("aria-label", `${text}: ${label}`);
      control.addEventListener("click", handler);
      return control;
    }

    function showButtons() {
      actions.replaceChildren(button("Edit date", edit), button("Returned", remove));
    }

    function edit() {
      const input = document.createElement("input");
      input.type = "date";
      input.required = true;
      input.value = book.returnDate;
      input.setAttribute("aria-label", `Return date for ${label}`);
      const save = button("Save", () => {
        if (!isValidDate(input.value)) {
          report("Enter a valid return date.");
          input.focus();
          return;
        }
        update(book.id, (books, index) => {
          books[index].returnDate = input.value;
        }, `Return date updated for ${label}.`);
      });
      const cancel = button("Cancel", () => {
        showButtons();
        actions.firstChild.focus();
        report("Edit cancelled.", "info");
      });
      actions.replaceChildren(input, save, cancel);
      input.focus();
    }

    function remove() {
      if (!window.confirm(`Mark ${label} as returned and remove this loan?`)) return;
      update(book.id, (books, index) => {
        books.splice(index, 1);
      }, `Returned: ${label}.`);
    }

    showButtons();
    return actions;
  }

  window.BookChanges = { isLate, createActions };
})();
