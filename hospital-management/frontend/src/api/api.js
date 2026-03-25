import axios from 'axios';

// Base URL of our Spring Boot backend
const BASE_URL = 'http://localhost:8080/api';

// Create an axios instance with default settings
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// This runs before every request automatically
// It adds the JWT token to the Authorization header
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// This runs after every response
// If we get 401 (Unauthorized), redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ---- AUTH APIs ----
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

// ---- DOCTOR APIs ----
export const getAllDoctors = () => api.get('/doctors');
export const getDoctorById = (id) => api.get(`/doctors/${id}`);
export const addDoctor = (data) => api.post('/doctors', data);
export const updateDoctor = (id, data) => api.put(`/doctors/${id}`, data);
export const deleteDoctor = (id) => api.delete(`/doctors/${id}`);

// ---- PATIENT APIs ----
export const getAllPatients = () => api.get('/patients');
export const addPatient = (data) => api.post('/patients', data);
export const updatePatient = (id, data) => api.put(`/patients/${id}`, data);
export const deletePatient = (id) => api.delete(`/patients/${id}`);

// ---- APPOINTMENT APIs ----
export const bookAppointment = (data) => api.post('/appointments/book', data);
export const getAllAppointments = () => api.get('/appointments');
export const getAppointmentsByPatient = (id) => api.get(`/appointments/patient/${id}`);
export const getAppointmentsByDoctor = (id) => api.get(`/appointments/doctor/${id}`);
export const updateAppointmentStatus = (id, status) =>
  api.put(`/appointments/${id}/status?status=${status}`);
export const cancelAppointment = (id) => api.put(`/appointments/${id}/cancel`);

export default api;
