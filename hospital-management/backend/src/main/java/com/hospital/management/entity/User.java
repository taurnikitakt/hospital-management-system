package com.hospital.management.entity;

import jakarta.persistence.*;
import lombok.Data;

// This table stores all users (Admin, Doctor, Patient)
@Entity
@Table(name = "users")
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // User's full name
    @Column(nullable = false)
    private String name;

    // Email is unique - used for login
    @Column(nullable = false, unique = true)
    private String email;

    // Password is stored as BCrypt hash (never plain text)
    @Column(nullable = false)
    private String password;

    // Role decides what user can access
    // Values: ADMIN, DOCTOR, PATIENT
    @Column(nullable = false)
    private String role;
}
