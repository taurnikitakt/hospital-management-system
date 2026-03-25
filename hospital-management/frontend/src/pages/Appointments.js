import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import {
  getAllAppointments,
  bookAppointment,
  getAllDoctors,
  getAllPatients,
  updateAppointmentStatus,
  cancelAppointment,
} from '../api/api';

// Appointments page - shows appointments and allows booking
function Appointments() {
  const role = localStorage.getItem('role');

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  // Booking form state
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    appointmentDate: '',
    symptoms: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  // Load appointments, doctors, and patients
  const fetchData = async () => {
    try {
      const [apptRes, docRes, patRes] = await Promise.all([
        getAllAppointments(),
        getAllDoctors(),
        getAllPatients(),
      ]);
      setAppointments(apptRes.data);
      setDoctors(docRes.data);
      setPatients(patRes.data);
    } catch (error) {
      console.error('Failed to load data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Book a new appointment
  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await bookAppointment(formData);
      setMessage('Appointment booked successfully!');
      setShowForm(false);
      fetchData();
    } catch (error) {
      setMessage('Failed to book appointment: ' + (error.response?.data?.error || ''));
    }
  };

  // Update status (Doctor can mark as COMPLETED)
  const handleStatusUpdate = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      setMessage(`Appointment marked as ${status}`);
      fetchData();
    } catch (error) {
      setMessage('Failed to update status.');
    }
  };

  // Cancel appointment
  const handleCancel = async (id) => {
    if (window.confirm('Cancel this appointment?')) {
      try {
        await cancelAppointment(id);
        setMessage('Appointment cancelled.');
        fetchData();
      } catch (error) {
        setMessage('Failed to cancel appointment.');
      }
    }
  };

  // Return badge class based on status
  const getBadgeClass = (status) => {
    if (status === 'BOOKED') return 'badge badge-booked';
    if (status === 'COMPLETED') return 'badge badge-completed';
    return 'badge badge-cancelled';
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="page-title">📅 Appointments</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Book Appointment'}
          </button>
        </div>

        {/* Message */}
        {message && <div className="alert alert-success" style={{ marginTop: '12px' }}>{message}</div>}

        {/* Booking Form */}
        {showForm && (
          <div className="card" style={{ margin: '20px 0', maxWidth: '480px' }}>
            <h3 style={{ marginBottom: '15px' }}>Book New Appointment</h3>
            <form onSubmit={handleBook}>
              {/* Select Patient */}
              <div className="form-group">
                <label>Select Patient</label>
                <select name="patientId" value={formData.patientId} onChange={handleChange} required>
                  <option value="">-- Select Patient --</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              {/* Select Doctor */}
              <div className="form-group">
                <label>Select Doctor</label>
                <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
                  <option value="">-- Select Doctor --</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>Dr. {d.name} ({d.specialization})</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="form-group">
                <label>Appointment Date</label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Symptoms */}
              <div className="form-group">
                <label>Symptoms / Reason</label>
                <textarea
                  name="symptoms"
                  rows="3"
                  placeholder="Describe symptoms or reason for visit"
                  value={formData.symptoms}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-success">Book Appointment</button>
            </form>
          </div>
        )}

        {/* Appointments Table */}
        {loading ? (
          <div className="loading">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <p style={{ color: '#888', marginTop: '20px' }}>No appointments found.</p>
        ) : (
          <div className="table-container" style={{ marginTop: '20px' }}>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Symptoms</th>
                  <th>Status</th>
                  {/* Action column for Doctor and Admin */}
                  {(role === 'DOCTOR' || role === 'ADMIN') && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt, index) => (
                  <tr key={appt.id}>
                    <td>{index + 1}</td>
                    <td>{appt.patient?.name}</td>
                    <td>Dr. {appt.doctor?.name}</td>
                    <td>{appt.appointmentDate}</td>
                    <td>{appt.symptoms || '-'}</td>
                    <td>
                      <span className={getBadgeClass(appt.status)}>{appt.status}</span>
                    </td>
                    {(role === 'DOCTOR' || role === 'ADMIN') && (
                      <td>
                        {appt.status === 'BOOKED' && (
                          <>
                            <button
                              className="btn btn-success"
                              style={{ marginRight: '6px', padding: '5px 10px', fontSize: '12px' }}
                              onClick={() => handleStatusUpdate(appt.id, 'COMPLETED')}
                            >
                              Complete
                            </button>
                            <button
                              className="btn btn-danger"
                              style={{ padding: '5px 10px', fontSize: '12px' }}
                              onClick={() => handleCancel(appt.id)}
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Appointments;
