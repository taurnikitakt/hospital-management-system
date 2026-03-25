package com.hospital.management.dto;

import lombok.Data;
import java.time.LocalDate;

// This class holds data for booking an appointment
@Data
public class AppointmentRequest {

    private Long patientId;
    private Long doctorId;
    private LocalDate appointmentDate;
    private String symptoms;
}
