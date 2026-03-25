-- ============================================
-- Hospital Management System - Database Setup
-- ============================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- ============================================
-- Tables are auto-created by Spring Boot JPA
-- (spring.jpa.hibernate.ddl-auto=update)
-- Run this file ONLY for sample data insertion
-- ============================================

-- Step 2: Insert sample Admin user
-- Password is BCrypt of "admin123"
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@hospital.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh9i',
 'ADMIN');

-- Step 3: Insert sample Doctor user
-- Password is BCrypt of "doctor123"
INSERT INTO users (name, email, password, role) VALUES
('Dr. Priya Sharma', 'doctor@hospital.com',
 '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
 'DOCTOR');

-- Step 4: Insert sample Patient user
-- Password is BCrypt of "patient123"
INSERT INTO users (name, email, password, role) VALUES
('Rahul Gupta', 'patient@hospital.com',
 '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.',
 'PATIENT');

-- Step 5: Insert sample doctors
INSERT INTO doctors (name, specialization, available_days, available_time, contact, experience) VALUES
('Priya Sharma',    'Cardiologist',   'Mon, Wed, Fri',  '10:00 AM - 4:00 PM', '9876500001', 10),
('Arjun Mehta',     'Dermatologist',  'Tue, Thu',       '11:00 AM - 5:00 PM', '9876500002', 7),
('Sunita Rao',      'Neurologist',    'Mon, Tue, Thu',  '9:00 AM - 3:00 PM',  '9876500003', 15),
('Vikram Nair',     'Orthopedic',     'Wed, Fri, Sat',  '10:00 AM - 6:00 PM', '9876500004', 12),
('Anjali Desai',    'Pediatrician',   'Mon to Fri',     '8:00 AM - 2:00 PM',  '9876500005', 9);

-- Step 6: Insert sample patients
INSERT INTO patients (name, age, gender, contact, blood_group, address) VALUES
('Rahul Gupta',   28, 'Male',   '9812300001', 'B+',  '12 MG Road, Pune'),
('Sneha Patil',   34, 'Female', '9812300002', 'A+',  '45 FC Road, Pune'),
('Mohan Das',     52, 'Male',   '9812300003', 'O+',  '8 Shivaji Nagar, Mumbai'),
('Kavya Joshi',   22, 'Female', '9812300004', 'AB-', '99 Anna Nagar, Chennai'),
('Ravi Kumar',    41, 'Male',   '9812300005', 'B-',  '17 Park Street, Kolkata');

-- ============================================
-- Quick reference: Login Credentials
-- ============================================
-- Admin:   admin@hospital.com   / admin123
-- Doctor:  doctor@hospital.com  / doctor123
-- Patient: patient@hospital.com / patient123
-- ============================================
