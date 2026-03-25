package com.hospital.management.repository;

import com.hospital.management.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

// Handles all database queries for Patient table
public interface PatientRepository extends JpaRepository<Patient, Long> {
    // JpaRepository gives us save, findAll, findById, delete for free
}
