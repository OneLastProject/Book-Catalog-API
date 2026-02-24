const Book = require("../models/bookSchema");

exports.createBook = async (req, res) => {
  try {
    console.log("Creating book with title:", req.body.title, "and author:", req.body.author);
    
    // Check if book with same title and author already exists
    const existingBook = await Book.findOne({
      title: req.body.title,
      author: req.body.author
    });

    if (existingBook) {
      console.log("Book already exists with ID:", existingBook._id);
      console.log("Current quantity:", existingBook.quantity);
      existingBook.quantity += 1;
      console.log("Increasing quantity by 1. New quantity:", existingBook.quantity);
      const updatedBook = await existingBook.save();
      console.log("Book quantity updated successfully");
      return res.status(200).json(updatedBook);
    }

    console.log("Book does not exist. Creating new book entry");
    const book = await Book.create({
      ...req.body,
      createdBy: req.user.id
    });

    console.log("Book created successfully with ID:", book._id, "and quantity:", book.quantity);
    res.status(201).json(book);
  } catch (error) {
    console.log("Error creating book:", error.message);
    res.status(500).json({ message: error.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("createdBy", "email");
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not authorized to update this book" });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    console.log("Attempting to delete book with ID:", req.params.id);
    
    const book = await Book.findById(req.params.id);

    if (!book) {
      console.log("Book not found with ID:", req.params.id);
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.createdBy.toString() !== req.user.id) {
      console.log("User not authorized to delete book with ID:", req.params.id);
      return res.status(403).json({ message: "You are not authorized to delete this book" });
    }

    console.log("Current quantity before deletion:", book.quantity);
    book.quantity -= 1;
    console.log("Quantity decreased by 1. New quantity:", book.quantity);

    if (book.quantity <= 0) {
      console.log("Quantity reached 0 or below. Removing book from database");
      await Book.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Book deleted successfully (quantity reached 0)" });
    } else {
      console.log("Saving book with updated quantity");
      const updatedBook = await book.save();
      console.log("Book quantity updated successfully to:", updatedBook.quantity);
      res.status(200).json({ message: "Quantity decreased by 1", book: updatedBook });
    }
  } catch (error) {
    console.log("Error deleting book:", error.message);
    res.status(500).json({ message: error.message });
  }
};