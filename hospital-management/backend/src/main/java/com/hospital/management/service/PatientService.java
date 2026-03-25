package com.hospital.management.service;

import com.hospital.management.entity.Patient;
import com.hospital.management.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

// This service handles all patient-related business logic
@Service
public class PatientService {

    @Autowired
    private PatientRepository patientRepository;

    // Get all patients from database
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // Get one patient by their ID
    public Patient getPatientById(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + id));
    }

    // Add a new patient record
    public Patient addPatient(Patient patient) {
        return patientRepository.save(patient);
    }

    // Update patient information
    public Patient updatePatient(Long id, Patient updatedPatient) {
        // First fetch existing patient
        Patient existingPatient = getPatientById(id);

        // Update the fields
        existingPatient.setName(updatedPatient.getName());
        existingPatient.setAge(updatedPatient.getAge());
        existingPatient.setGender(updatedPatient.getGender());
        existingPatient.setContact(updatedPatient.getContact());
        existingPatient.setBloodGroup(updatedPatient.getBloodGroup());
        existingPatient.setAddress(updatedPatient.getAddress());

        return patientRepository.save(existingPatient);
    }

    // Delete a patient record
    public void deletePatient(Long id) {
        getPatientById(id); // will throw error if not found
        patientRepository.deleteById(id);
    }
}
