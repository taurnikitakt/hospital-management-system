import React from 'react';

// This component shows a single doctor's info as a card
function DoctorCard({ doctor, onDelete, userRole }) {
  return (
    <div className="card">
      <h3>Dr. {doctor.name}</h3>
      <p>🩺 <strong>Specialization:</strong> {doctor.specialization}</p>
      <p>📅 <strong>Available Days:</strong> {doctor.availableDays}</p>
      <p>⏰ <strong>Time:</strong> {doctor.availableTime}</p>
      <p>📞 <strong>Contact:</strong> {doctor.contact}</p>
      <p>🏆 <strong>Experience:</strong> {doctor.experience} years</p>

      {/* Only Admin can delete a doctor */}
      {userRole === 'ADMIN' && (
        <button
          className="btn btn-danger"
          style={{ marginTop: '10px' }}
          onClick={() => onDelete(doctor.id)}
        >
          Delete
        </button>
      )}
    </div>
  );
}

export default DoctorCard;
