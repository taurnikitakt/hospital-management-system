package com.hospital.management.repository;

import com.hospital.management.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// Handles all database queries for Appointment table
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Get all appointments for a specific patient
    List<Appointment> findByPatientId(Long patientId);

    // Get all appointments for a specific doctor
    List<Appointment> findByDoctorId(Long doctorId);

    // Get appointments by status (BOOKED / COMPLETED / CANCELLED)
    List<Appointment> findByStatus(String status);
}
