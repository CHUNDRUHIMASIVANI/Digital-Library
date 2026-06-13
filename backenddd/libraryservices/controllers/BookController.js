const BookService = require("../services/BookService");

const addBook = async (req, res) => {
    try {
        const book = await BookService.addBook(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBooks = async (req, res) => {
    try {
        const books = await BookService.getBooks();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookById = async (req, res) => {
    try {
        const book = await BookService.getBookById(req.params.id);
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBook = async (req, res) => {
    try {
        const book = await BookService.updateBook(req.params.id, req.body);
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        await BookService.deleteBook(req.params.id);
        res.json({ message: "Book Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
};