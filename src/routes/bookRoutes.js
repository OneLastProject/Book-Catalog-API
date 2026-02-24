const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/isAuth");
const validateRequest = require("../middleware/validateRequest");
const { createBookSchema, updateBookSchema } = require("../validations/bookValidation");
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook
} = require("../controllers/bookController");

router.get("/", getAllBooks);
router.get("/:id", getBookById);

router.post("/", authMiddleware, validateRequest(createBookSchema), createBook);
router.put("/:id", authMiddleware, validateRequest(updateBookSchema), updateBook);
router.delete("/:id", authMiddleware, deleteBook);

module.exports = router;