package com.hospital.management.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

// This table stores appointment bookings
@Entity
@Table(name = "appointments")
@Data
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Link to patient who booked appointment
    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;

    // Link to doctor for this appointment
    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    // Date of appointment
    private LocalDate appointmentDate;

    // Status: BOOKED, COMPLETED, CANCELLED
    private String status;

    // Any symptoms or reason for visit
    private String symptoms;
}
