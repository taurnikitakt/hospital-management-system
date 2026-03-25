import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Navbar shown on every page after login
function Navbar() {
  const navigate = useNavigate();

  // Get user info from localStorage
  const name = localStorage.getItem('name');
  const role = localStorage.getItem('role');

  // Logout - clear localStorage and go to login page
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h2>🏥 Hospital Management</h2>

      <div>
        {/* Common links for all roles */}
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/doctors">Doctors</Link>

        {/* Only Admins and Doctors can see patients */}
        {(role === 'ADMIN' || role === 'DOCTOR') && (
          <Link to="/patients">Patients</Link>
        )}

        {/* Appointments link */}
        <Link to="/appointments">Appointments</Link>

        {/* Show logged-in user name */}
        <span style={{ marginLeft: '20px', fontSize: '14px', opacity: 0.9 }}>
          👤 {name} ({role})
        </span>

        {/* Logout button */}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
