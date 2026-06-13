package com.klu.digitallibrary.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klu.digitallibrary.models.User;
import com.klu.digitallibrary.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {

        return userRepository.save(user);

    }

    public User loginUser(
            String email,
            String password
    ) {

        return userRepository
                .findByEmailAndPassword(
                        email,
                        password
                );

    }

	public List<User> getAllUsers() {
		// TODO Auto-generated method stub
		return null;
	}
}