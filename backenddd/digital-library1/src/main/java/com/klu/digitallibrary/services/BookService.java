package com.klu.digitallibrary.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klu.digitallibrary.models.Book;
import com.klu.digitallibrary.repository.BookRepository;

@Service
public class BookService {

    @Autowired
    private BookRepository bookRepository;

    public List<Book> getAllBooks() {

        return bookRepository.findAll();

    }

    public Book getBookById(Long id) {

        return bookRepository.findById(id).orElse(null);

    }

    public Book addBook(Book book) {

        return bookRepository.save(book);

    }

    public void deleteBook(Long id) {

        bookRepository.deleteById(id);

    }
}