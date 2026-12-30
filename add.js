/* Owner: Kazi Azmainur Rahman. Shared storage and lending form. */
(() => {
  'use strict';
  const STORAGE_KEY = 'books';
  function isValidDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T12:00:00`);
    return !Number.isNaN(date.getTime()) && date.getFullYear() > 0 &&
      date.getFullYear() === Number(value.slice(0, 4)) &&
      date.getMonth() + 1 === Number(value.slice(5, 7)) && date.getDate() === Number(value.slice(8, 10));
  }
  function readBooks() {
    const books = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(books) || books.some(book => !book ||
      typeof book.id !== 'string' || typeof book.bookName !== 'string' ||
      typeof book.studentId !== 'string' || !isValidDate(book.returnDate))) {
      throw new Error('Saved book data is invalid. Existing data has not been overwritten.');
    }
    return books;
  }
  function saveBooks(books) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    document.dispatchEvent(new Event('books:updated'));
  }
  window.BookLending = { STORAGE_KEY, readBooks, saveBooks, isValidDate };
  const form = document.getElementById('lend-form');
  const message = document.getElementById('form-message');
  form.addEventListener('submit', event => {
    event.preventDefault();
    message.textContent = '';
    const fields = ['book-name', 'student-id', 'return-date'].map(id => document.getElementById(id));
    const labels = ['Book name', 'Student ID', 'Return date'];
    for (const [index, field] of fields.entries()) {
      if (!field.value.trim()) {
        message.dataset.type = 'error';
        message.textContent = `${labels[index]} is required. Nothing was saved.`;
        field.focus();
        return;
      }
    }
    if (!isValidDate(fields[2].value)) {
      message.dataset.type = 'error';
      message.textContent = 'Enter a valid return date. Nothing was saved.';
      fields[2].focus();
      return;
    }
    try {
      const books = readBooks();
      const id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      books.push({ id, bookName: fields[0].value.trim(), studentId: fields[1].value.trim(), returnDate: fields[2].value });
      saveBooks(books);
      form.reset();
      message.dataset.type = 'success';
      message.textContent = 'Book lent and saved successfully.';
      fields[0].focus();
    } catch (error) {
      message.dataset.type = 'error';
      message.textContent = `Could not save this book. Check browser storage and saved data. ${error.message}`;
    }
  });
})();
