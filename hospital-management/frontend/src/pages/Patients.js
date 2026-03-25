import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getAllPatients, addPatient, updatePatient, deletePatient } from '../api/api';

// Patients page - Admin and Doctor can manage patient records
function Patients() {
  const role = localStorage.getItem('role');

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // For editing an existing patient
  const [editingId, setEditingId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    contact: '',
    bloodGroup: '',
    address: '',
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await getAllPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Failed to load patients', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Reset form to empty state
  const resetForm = () => {
    setFormData({ name: '', age: '', gender: 'Male', contact: '', bloodGroup: '', address: '' });
    setEditingId(null);
    setShowForm(false);
  };

  // Submit form - either add or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing patient
        await updatePatient(editingId, formData);
        setMessage('Patient updated successfully!');
      } else {
        // Add new patient
        await addPatient(formData);
        setMessage('Patient added successfully!');
      }
      setIsError(false);
      resetForm();
      fetchPatients();
    } catch (error) {
      setIsError(true);
      setMessage(error.response?.data?.error || 'Operation failed. Try again.');
    }
  };

  // Load patient data into form for editing
  const handleEdit = (patient) => {
    setFormData({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      contact: patient.contact,
      bloodGroup: patient.bloodGroup || '',
      address: patient.address || '',
    });
    setEditingId(patient.id);
    setShowForm(true);
    // Scroll up to the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete a patient record
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient record?')) {
      try {
        await deletePatient(id);
        setMessage('Patient deleted successfully!');
        setIsError(false);
        fetchPatients();
      } catch (error) {
        setIsError(true);
        setMessage('Failed to delete patient.');
      }
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">

        {/* Page Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="page-title">🧑 Patients</h1>
          <button
            className="btn btn-primary"
            onClick={() => { resetForm(); setShowForm(!showForm); }}
          >
            {showForm && !editingId ? 'Cancel' : '+ Add Patient'}
          </button>
        </div>

        {/* Alert message */}
        {message && (
          <div className={`alert ${isError ? 'alert-error' : 'alert-success'}`}
            style={{ marginTop: '12px' }}>
            {message}
          </div>
        )}

        {/* Add / Edit Patient Form */}
        {showForm && (
          <div className="card" style={{ margin: '20px 0', maxWidth: '520px' }}>
            <h3 style={{ marginBottom: '15px' }}>
              {editingId ? '✏️ Edit Patient' : '➕ Add New Patient'}
            </h3>
            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Rohit Verma"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    placeholder="e.g. 35"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Contact Number</label>
                  <input
                    type="text"
                    name="contact"
                    placeholder="e.g. 9876543210"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Blood Group</label>
                  <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>
                    <option value="">-- Select --</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  rows="2"
                  placeholder="e.g. 12 MG Road, Pune"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-success">
                  {editingId ? 'Update Patient' : 'Save Patient'}
                </button>
                <button type="button" className="btn btn-warning" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Patients Table */}
        {loading ? (
          <div className="loading">Loading patients...</div>
        ) : patients.length === 0 ? (
          <p style={{ color: '#888', marginTop: '20px' }}>
            No patients found. Add a patient to get started.
          </p>
        ) : (
          <div className="table-container" style={{ marginTop: '20px' }}>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Blood Group</th>
                  <th>Contact</th>
                  <th>Address</th>
                  {/* Only Admin sees action buttons */}
                  {role === 'ADMIN' && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {patients.map((patient, index) => (
                  <tr key={patient.id}>
                    <td>{index + 1}</td>
                    <td><strong>{patient.name}</strong></td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>
                      {patient.bloodGroup ? (
                        <span className="badge" style={{ background: '#fce8e6', color: '#c5221f' }}>
                          {patient.bloodGroup}
                        </span>
                      ) : '-'}
                    </td>
                    <td>{patient.contact}</td>
                    <td>{patient.address || '-'}</td>
                    {role === 'ADMIN' && (
                      <td>
                        <button
                          className="btn btn-warning"
                          style={{ marginRight: '6px', padding: '5px 10px', fontSize: '12px' }}
                          onClick={() => handleEdit(patient)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          style={{ padding: '5px 10px', fontSize: '12px' }}
                          onClick={() => handleDelete(patient.id)}
                        >
                          Delete
                        </button>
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

export default Patients;
