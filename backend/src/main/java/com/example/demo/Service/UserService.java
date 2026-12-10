package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.Modal.User;
import com.example.demo.Repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepo,
            PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    // Get all users
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    // Get user by ID
    public Optional<User> getUserById(Long id) {
        return userRepo.findById(id);
    }

    // Register a new user
    public User registerUser(User user) {
        user.setId(null);
        user.setPassword(
            passwordEncoder.encode(user.getPassword())
        );

        if (user.getRole() == null || user.getRole().isBlank()) {
            user.setRole("RESIDENT");
        }

        return userRepo.save(user);
    }

    // Update user details
    public Optional<User> updateUser(Long id, User newData) {
        return userRepo.findById(id).map(existing -> {
            existing.setName(newData.getName());
            existing.setUsername(newData.getUsername());

            if (newData.getPassword() != null
                    && !newData.getPassword().isBlank()) {
                existing.setPassword(
                    passwordEncoder.encode(newData.getPassword())
                );
            }

            return userRepo.save(existing);
        });
    }

    // Delete user
    public boolean deleteUser(Long id) {
        if (!userRepo.existsById(id)) {
            return false;
        }

        userRepo.deleteById(id);
        return true;
    }
}