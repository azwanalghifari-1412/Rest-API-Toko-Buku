const express = require('express');
const router = express.Router();

const validateBook = require('../middleware/validateBook');

let books = [
  { id: 1, title: 'Belajar Node.js', author: 'Budi', year: 2022 },
  { id: 2, title: 'Express untuk Pemula', author: 'Siti', year: 2023 }
];

let nextId = 3;

router.get('/', (req, res) => {
  res.json(books);
});

router.get('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    const err = new Error('Buku tidak ditemukan');
    err.status = 404;
    return next(err);
  }

  res.json(book);
});

router.post('/', validateBook, (req, res) => {
  const { title, author, year } = req.body;

  const newBook = { id: nextId++, title, author, year };
  books.push(newBook);

  res.status(201).json(newBook);
});

router.put('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    const err = new Error('Buku tidak ditemukan');
    err.status = 404;
    return next(err);
  }

  const { title, author, year } = req.body;

  if (title !== undefined) books[index].title = title;
  if (author !== undefined) books[index].author = author;
  if (year !== undefined) books[index].year = year;

  res.json(books[index]);
});

router.delete('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    const err = new Error('Buku tidak ditemukan');
    err.status = 404;
    return next(err);
  }

  const deleted = books.splice(index, 1)[0];
  res.json({ message: 'Buku dihapus', book: deleted });
});

module.exports = router;
