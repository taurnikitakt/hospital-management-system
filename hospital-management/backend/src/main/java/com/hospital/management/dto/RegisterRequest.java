package com.hospital.management.dto;

import lombok.Data;

// This class holds data coming from register form
@Data
public class RegisterRequest {

    private String name;
    private String email;
    private String password;

    // Role: ADMIN, DOCTOR, PATIENT
    private String role;
}
