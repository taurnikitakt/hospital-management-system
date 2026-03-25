package com.hospital.management.entity;

import jakarta.persistence.*;
import lombok.Data;

// This table stores patient details
@Entity
@Table(name = "patients")
@Data
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private int age;

    // Male / Female / Other
    private String gender;

    // Patient's phone number
    private String contact;

    // Blood group (optional but useful)
    private String bloodGroup;

    // Address for records
    private String address;
}
