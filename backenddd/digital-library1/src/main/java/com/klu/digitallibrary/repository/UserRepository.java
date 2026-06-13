package com.klu.digitallibrary.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.klu.digitallibrary.models.User;

public interface UserRepository
        extends JpaRepository<User, Long> {

    User findByEmailAndPassword(
            String email,
            String password
    );

}