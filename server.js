const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = 3001; // Keep it simple!

// Connect to MongoDB (Direct connection - simplest)
mongoose.connect('mongodb://localhost:27017/book-crud', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: String,
  publicationYear: Number,
});

const Book = mongoose.model('Book', bookSchema);


// GET all books
app.get('/books', (req, res) => {
  Book.find()
    .then(books => res.json(books))
    .catch(err => console.error(err)); // Simple error handling
});

// POST a new book
app.post('/books', (req, res) => {
  const newBook = new Book({
    title: req.body.title,
    author: req.body.author,
    genre: req.body.genre,
    publicationYear: req.body.publicationYear
  });

  newBook
    .save()
    .then(() => res.status(201).json(newBook)) // 201 Created
    .catch(err => console.error(err));
});


// GET a single book by ID
app.get('/books/:id', (req, res) => {
  Book.findById(req.params.id)
    .then(book => res.json(book))
    .catch(err => console.error(err));
});

// PUT (Update) a book by ID
app.put('/books/:id', (req, res) => {
  Book.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(book => res.json(book))
    .catch(err => console.error(err));
});

// DELETE a book by ID
app.delete('/books/:id', (req, res) => {
  Book.findByIdAndDelete(req.params.id)
    .then(book => res.json(book))
    .catch(err => console.error(err));
});


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
