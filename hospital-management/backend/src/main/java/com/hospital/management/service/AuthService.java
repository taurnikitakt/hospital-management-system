package com.hospital.management.service;

import com.hospital.management.dto.LoginRequest;
import com.hospital.management.dto.RegisterRequest;
import com.hospital.management.entity.User;
import com.hospital.management.repository.UserRepository;
import com.hospital.management.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

// This service handles all login and register logic
@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // Register a new user
    public String register(RegisterRequest request) {

        // Check if email already exists in database
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered. Please use a different email.");
        }

        // Create new user object
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Hash the password before saving (never save plain text)
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole().toUpperCase());

        // Save user to database
        userRepository.save(user);

        return "User registered successfully!";
    }

    // Login and return JWT token
    public Map<String, String> login(LoginRequest request) {

        // Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found with this email."));

        // Check if password matches the hashed password in database
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Incorrect password. Please try again.");
        }

        // Generate JWT token with email and role
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        // Return token + user info to frontend
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", user.getRole());
        response.put("name", user.getName());
        response.put("email", user.getEmail());

        return response;
    }
}
