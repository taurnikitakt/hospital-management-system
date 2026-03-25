package com.hospital.management.entity;

import jakarta.persistence.*;
import lombok.Data;

// This table stores doctor information
@Entity
@Table(name = "doctors")
@Data
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    // Example: Cardiologist, Dermatologist, etc.
    private String specialization;

    // Example: "Monday, Wednesday, Friday"
    private String availableDays;

    // Example: "10:00 AM - 5:00 PM"
    private String availableTime;

    // Doctor's contact number
    private String contact;

    // Years of experience
    private int experience;
}
