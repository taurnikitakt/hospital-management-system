package com.hospital.management.repository;

import com.hospital.management.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// Handles all database queries for Doctor table
public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    // Find doctors by their specialization
    List<Doctor> findBySpecialization(String specialization);
}
