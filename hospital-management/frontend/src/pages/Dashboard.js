import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getAllDoctors, getAllPatients, getAllAppointments } from '../api/api';

// Dashboard - first page after login, shows summary stats
function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const name = localStorage.getItem('name');

  // Stats to display
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    bookedCount: 0,
  });

  const [loading, setLoading] = useState(true);

  // Load stats when page opens
  useEffect(() => {
    // If not logged in, redirect to login
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }

    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Fetch all data in parallel for speed
      const [doctorsRes, patientsRes, appointmentsRes] = await Promise.all([
        getAllDoctors(),
        getAllPatients(),
        getAllAppointments(),
      ]);

      const appointments = appointmentsRes.data;
      const bookedCount = appointments.filter(a => a.status === 'BOOKED').length;

      setStats({
        totalDoctors: doctorsRes.data.length,
        totalPatients: patientsRes.data.length,
        totalAppointments: appointments.length,
        bookedCount,
      });
    } catch (error) {
      console.error('Failed to load stats', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1 className="page-title">Welcome back, {name}! 👋</h1>
        <p style={{ color: '#666', marginBottom: '25px' }}>
          Role: <strong>{role}</strong> — Here's your hospital overview.
        </p>

        {loading ? (
          <div className="loading">Loading dashboard...</div>
        ) : (
          <>
            {/* Stats Summary Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{stats.totalDoctors}</div>
                <div className="stat-label">👨‍⚕️ Total Doctors</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.totalPatients}</div>
                <div className="stat-label">🧑 Total Patients</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.totalAppointments}</div>
                <div className="stat-label">📅 Total Appointments</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.bookedCount}</div>
                <div className="stat-label">🟢 Active Bookings</div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <h2 style={{ marginBottom: '15px', fontSize: '18px', color: '#333' }}>
              Quick Actions
            </h2>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => navigate('/doctors')}>
                View Doctors
              </button>
              <button className="btn btn-success" onClick={() => navigate('/appointments')}>
                View Appointments
              </button>
              {(role === 'ADMIN' || role === 'DOCTOR') && (
                <button className="btn btn-warning" onClick={() => navigate('/patients')}>
                  View Patients
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
