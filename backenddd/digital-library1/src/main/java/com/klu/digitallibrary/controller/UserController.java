package com.klu.digitallibrary.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.klu.digitallibrary.models.User;
import com.klu.digitallibrary.repository.UserRepository;
import com.klu.digitallibrary.security.JwtUtil;
import com.klu.digitallibrary.services.UserService;

@RestController

@CrossOrigin(origins = "http://localhost:5173")

@RequestMapping("/users")

public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User registerUser(
            @RequestBody User user
    ) {

        return userRepository.save(user);

    }

    @PostMapping("/login")
    public String loginUser(
            @RequestBody User user
    ) {

        User existingUser =
                userService.loginUser(
                        user.getEmail(),
                        user.getPassword()
                );

        if (existingUser != null) {

            return JwtUtil.generateToken(
                    user.getEmail()
            );

        }

        return "Invalid Credentials";

    }

    @GetMapping
    public List<User> getAllUsers() {

        return userRepository.findAll();

    }

}