package com.klu.digitallibrary.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.klu.digitallibrary.models.Book;
import com.klu.digitallibrary.repository.BookRepository;

@RestController
@RequestMapping("/books")
@CrossOrigin("*")
public class BookController {

    @Autowired
    private BookRepository bookRepository;

    // Add Book using POST API
    @PostMapping
    public Book addBook(@RequestBody Book book) {

        return bookRepository.save(book);
    }

    // Get All Books
    @GetMapping
    public List<Book> getAllBooks() {

        return bookRepository.findAll();
    }

    // Get Book By ID
    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Long id) {

        return bookRepository.findById(id).orElse(null);
    }

    // Update Book
    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id,
                           @RequestBody Book updatedBook) {

        Book book = bookRepository.findById(id).orElse(null);

        if (book != null) {

            book.setTitle(updatedBook.getTitle());
            book.setAuthor(updatedBook.getAuthor());
            book.setCategory(updatedBook.getCategory());
            book.setAvailability(updatedBook.getAvailability());
            book.setSummary(updatedBook.getSummary());

            return bookRepository.save(book);
        }

        return null;
    }

    // Delete Book
    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable Long id) {

        bookRepository.deleteById(id);

        return "Book Deleted Successfully";
    }

    // Add Sample Book
    @GetMapping("/addsample")
    public String addSampleBook() {

        Book book = new Book();

        book.setTitle("Artificial Intelligence Basics");
        book.setAuthor("John Smith");
        book.setCategory("AI");
        book.setAvailability(true);
        book.setSummary("Beginner friendly AI book");

        bookRepository.save(book);

        return "Book Added Successfully";
    }
}