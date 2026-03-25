package com.hospital.management.dto;

import lombok.Data;

// This class holds data coming from login form
@Data
public class LoginRequest {
    private String email;
    private String password;
}
