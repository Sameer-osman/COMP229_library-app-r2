const express = require("express");
const Book = require("../models/Book");
const router = express.Router();

// Add Book
router.post("/", async (req, res) => {
  console.log("POST /api/books HIT");
  console.log("BODY RECEIVED:", req.body);

  try {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
  } catch (error) {
    console.log("ERROR SAVING BOOK:", error);
    res.status(500).json({ error: "Failed to add book" });
  }
});


// Get all books
router.get("/", async (req, res) => {
  console.log(" GET /api/books HIT");
  const books = await Book.find();
  console.log(" BOOKS FROM DB:", books);
  res.json(books);
});


// Get one book
router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

// Update Book
router.put("/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(book);
});

// Delete Book
router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

module.exports = router;
