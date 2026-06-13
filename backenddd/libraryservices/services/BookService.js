const Book = require("../models/BookModel");

const addBook = async (bookData) => {
    return await Book.create(bookData);
};

const getBooks = async () => {
    return await Book.find();
};

const getBookById = async (id) => {
    return await Book.findById(id);
};

const updateBook = async (id, bookData) => {
    return await Book.findByIdAndUpdate(id, bookData, { new: true });
};

const deleteBook = async (id) => {
    return await Book.findByIdAndDelete(id);
};

module.exports = {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
};