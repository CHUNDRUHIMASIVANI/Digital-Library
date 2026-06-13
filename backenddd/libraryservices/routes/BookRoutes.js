const express = require("express");

const router = express.Router();

const BookController = require("../controllers/BookController");
const verifyToken = require("../middleware/authMiddleware");

// Protected Routes
router.post("/add", verifyToken, BookController.addBook);

router.put("/:id", verifyToken, BookController.updateBook);

router.delete("/:id", verifyToken, BookController.deleteBook);

// Public Routes
router.get("/", BookController.getBooks);

router.get("/:id", BookController.getBookById);

module.exports = router;