package com.klu.digitallibrary.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klu.digitallibrary.models.Book;

public interface BookRepository extends JpaRepository<Book, Long> {

}