import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import DoctorCard from '../components/DoctorCard';
import { getAllDoctors, addDoctor, deleteDoctor } from '../api/api';

// Doctors page - shows all doctors, Admin can add/delete
function Doctors() {
  const role = localStorage.getItem('role');

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  // Form state for adding new doctor
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    availableDays: '',
    availableTime: '',
    contact: '',
    experience: '',
  });

  // Load all doctors when page opens
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await getAllDoctors();
      setDoctors(response.data);
    } catch (error) {
      console.error('Failed to load doctors', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new doctor (Admin only)
  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      await addDoctor(formData);
      setMessage('Doctor added successfully!');
      setShowForm(false);
      setFormData({ name: '', specialization: '', availableDays: '', availableTime: '', contact: '', experience: '' });
      fetchDoctors(); // Reload list
    } catch (error) {
      setMessage('Failed to add doctor.');
    }
  };

  // Delete doctor (Admin only)
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      try {
        await deleteDoctor(id);
        setMessage('Doctor deleted successfully!');
        fetchDoctors();
      } catch (error) {
        setMessage('Failed to delete doctor.');
      }
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="page-title">👨‍⚕️ Doctors</h1>

          {/* Only Admin can add a doctor */}
          {role === 'ADMIN' && (
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancel' : '+ Add Doctor'}
            </button>
          )}
        </div>

        {/* Message */}
        {message && <div className="alert alert-success">{message}</div>}

        {/* Add Doctor Form (visible only when showForm is true) */}
        {showForm && role === 'ADMIN' && (
          <div className="card" style={{ marginBottom: '25px', maxWidth: '500px' }}>
            <h3 style={{ marginBottom: '15px' }}>Add New Doctor</h3>
            <form onSubmit={handleAddDoctor}>
              {[
                { name: 'name', label: 'Doctor Name', placeholder: 'e.g. Rahul Sharma' },
                { name: 'specialization', label: 'Specialization', placeholder: 'e.g. Cardiologist' },
                { name: 'availableDays', label: 'Available Days', placeholder: 'e.g. Mon, Wed, Fri' },
                { name: 'availableTime', label: 'Available Time', placeholder: 'e.g. 10:00 AM - 5:00 PM' },
                { name: 'contact', label: 'Contact Number', placeholder: 'e.g. 9876543210' },
                { name: 'experience', label: 'Years of Experience', placeholder: 'e.g. 5' },
              ].map((field) => (
                <div className="form-group" key={field.name}>
                  <label>{field.label}</label>
                  <input
                    type="text"
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}
              <button type="submit" className="btn btn-success">Save Doctor</button>
            </form>
          </div>
        )}

        {/* Doctor Cards */}
        {loading ? (
          <div className="loading">Loading doctors...</div>
        ) : doctors.length === 0 ? (
          <p style={{ color: '#888' }}>No doctors found. Admin can add doctors.</p>
        ) : (
          <div className="cards-grid">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onDelete={handleDelete}
                userRole={role}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Doctors;
