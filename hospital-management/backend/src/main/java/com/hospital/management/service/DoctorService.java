package com.hospital.management.service;

import com.hospital.management.entity.Doctor;
import com.hospital.management.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

// This service handles all doctor-related business logic
@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    // Get all doctors from database
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // Get one doctor by their ID
    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found with ID: " + id));
    }

    // Get doctors by specialization (e.g., "Cardiologist")
    public List<Doctor> getDoctorsBySpecialization(String specialization) {
        return doctorRepository.findBySpecialization(specialization);
    }

    // Add a new doctor (only Admin can do this)
    public Doctor addDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    // Update doctor details
    public Doctor updateDoctor(Long id, Doctor updatedDoctor) {
        // First check if doctor exists
        Doctor existingDoctor = getDoctorById(id);

        // Update fields
        existingDoctor.setName(updatedDoctor.getName());
        existingDoctor.setSpecialization(updatedDoctor.getSpecialization());
        existingDoctor.setAvailableDays(updatedDoctor.getAvailableDays());
        existingDoctor.setAvailableTime(updatedDoctor.getAvailableTime());
        existingDoctor.setContact(updatedDoctor.getContact());
        existingDoctor.setExperience(updatedDoctor.getExperience());

        return doctorRepository.save(existingDoctor);
    }

    // Delete a doctor by ID
    public void deleteDoctor(Long id) {
        // Check if doctor exists before deleting
        getDoctorById(id);
        doctorRepository.deleteById(id);
    }
}
