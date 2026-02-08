import React, { useState, useEffect } from 'react';
import { anesthesistService } from '../services';
import './ManagementPage.css';

function AnesthesistManagement({ canDelete = true }) {
  const [anesthesists, setAnesthesists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    employeeID: '',
    specialty: '',
    phone: '',
    email: '',
  });

  useEffect(() => {
    fetchAnesthesists();
  }, []);

  const fetchAnesthesists = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await anesthesistService.getAnesthesists();
      setAnesthesists(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError('Failed to fetch anesthesists');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (editingId) {
        const updated = await anesthesistService.updateAnesthesist(editingId, formData);
        setAnesthesists(anesthesists.map(a => (a._id || a.id) === editingId ? updated : a));
      } else {
        const created = await anesthesistService.createAnesthesist(formData);
        setAnesthesists([created, ...anesthesists]);
      }
      
      resetForm();
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (anesthesist) => {
    setEditingId(anesthesist._id || anesthesist.id);
    setFormData({
      name: anesthesist.name || '',
      employeeID: anesthesist.employeeID || '',
      specialty: anesthesist.specialty || '',
      phone: anesthesist.phone || '',
      email: anesthesist.email || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this anesthesist?')) return;
    
    setLoading(true);
    try {
      await anesthesistService.deleteAnesthesist(id);
      setAnesthesists(anesthesists.filter(a => (a._id || a.id) !== id));
    } catch (err) {
      setError('Failed to delete anesthesist');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', employeeID: '', specialty: '', phone: '', email: '' });
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div>
          <h2>Anesthesist Management</h2>
          <p>{anesthesists.length} anesthesists registered</p>
        </div>
        <button className="btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : '+ Add Anesthesist'}
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {showForm && (
        <div className="form-card">
          <h3>{editingId ? 'Edit Anesthesist' : 'Add New Anesthesist'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-col">
                <label>Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-col">
                <label>Employee ID *</label>
                <input type="text" name="employeeID" value={formData.employeeID} onChange={handleInputChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Specialty</label>
                <input type="text" name="specialty" value={formData.specialty} onChange={handleInputChange} placeholder="e.g., Cardiac Anesthesia" />
              </div>
              <div className="form-col">
                <label>Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
              </div>
              <div className="form-col">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Saving...' : (editingId ? 'Update' : 'Create')}
              </button>
              <button type="button" className="btn-secondary" onClick={() => { resetForm(); setShowForm(false); }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        {loading && !anesthesists.length ? (
          <div className="loading-state">Loading anesthesists...</div>
        ) : anesthesists.length === 0 ? (
          <div className="empty-state">No anesthesists found. Add your first anesthesist.</div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Specialty</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {anesthesists.map((anesthesist) => (
                  <tr key={anesthesist._id || anesthesist.id}>
                    <td className="employee-id">{anesthesist.employeeID}</td>
                    <td className="name">{anesthesist.name}</td>
                    <td>{anesthesist.specialty || 'N/A'}</td>
                    <td>{anesthesist.phone || 'N/A'}</td>
                    <td>{anesthesist.email || 'N/A'}</td>
                    <td className="actions">
                      <button className="btn-icon edit" onClick={() => handleEdit(anesthesist)} title="Edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </button>
                      {canDelete && (
                        <button className="btn-icon delete" onClick={() => handleDelete(anesthesist._id || anesthesist.id)} title="Delete">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </button>
                      )}
                    </td>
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

export default AnesthesistManagement;
