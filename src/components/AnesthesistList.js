import React, { useState, useEffect } from 'react';
import { anesthesistService } from '../services';
import './AnesthesistList.css';

/**
 * Example component demonstrating how to use the anesthesistService
 */
function AnesthesistList() {
  const [anesthesists, setAnesthesists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Form state for creating/updating anesthesists
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    licenseNumber: '',
  });

  // Fetch anesthesists on component mount
  useEffect(() => {
    fetchAnesthesists();
  }, []);

  /**
   * Fetch all anesthesists
   */
  const fetchAnesthesists = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await anesthesistService.getAnesthesists();
      // Handle both array response and paginated response
      setAnesthesists(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError('Failed to fetch anesthesists: ' + (err.message || 'Unknown error'));
      console.error('Error fetching anesthesists:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new anesthesist
   */
  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const newAnesthesist = await anesthesistService.createAnesthesist(formData);
      setAnesthesists([...anesthesists, newAnesthesist]);
      setFormData({ name: '', email: '', phone: '', specialization: '', licenseNumber: '' });
      alert('Anesthesist created successfully!');
    } catch (err) {
      setError('Failed to create anesthesist: ' + (err.message || 'Unknown error'));
      console.error('Error creating anesthesist:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update an existing anesthesist
   */
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingId) return;

    setLoading(true);
    setError(null);

    try {
      const updated = await anesthesistService.updateAnesthesist(editingId, formData);
      setAnesthesists(anesthesists.map(a => a._id === editingId || a.id === editingId ? updated : a));
      setEditingId(null);
      setFormData({ name: '', email: '', phone: '', specialization: '', licenseNumber: '' });
      alert('Anesthesist updated successfully!');
    } catch (err) {
      setError('Failed to update anesthesist: ' + (err.message || 'Unknown error'));
      console.error('Error updating anesthesist:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete an anesthesist
   */
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this anesthesist?')) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await anesthesistService.deleteAnesthesist(id);
      setAnesthesists(anesthesists.filter(a => (a._id || a.id) !== id));
      alert('Anesthesist deleted successfully!');
    } catch (err) {
      setError('Failed to delete anesthesist: ' + (err.message || 'Unknown error'));
      console.error('Error deleting anesthesist:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Start editing an anesthesist
   */
  const startEdit = (anesthesist) => {
    setEditingId(anesthesist._id || anesthesist.id);
    setFormData({
      name: anesthesist.name || '',
      email: anesthesist.email || '',
      phone: anesthesist.phone || '',
      specialization: anesthesist.specialization || '',
      licenseNumber: anesthesist.licenseNumber || '',
    });
  };

  /**
   * Cancel editing
   */
  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', specialization: '', licenseNumber: '' });
  };

  /**
   * Handle form input changes
   */
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="anesthesist-list-container">
      <h2>Anesthesist Management</h2>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* Anesthesist Form */}
      <div className="form-section">
        <h3>{editingId ? 'Edit Anesthesist' : 'Add New Anesthesist'}</h3>
        <form onSubmit={editingId ? handleUpdate : handleCreate}>
          <div className="form-grid">
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Specialization:</label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>License Number:</label>
              <input
                type="text"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Processing...' : (editingId ? 'Update Anesthesist' : 'Add Anesthesist')}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="cancel-btn">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Anesthesists Table */}
      <div className="table-section">
        <h3>Anesthesists List</h3>
        {loading && !anesthesists.length ? (
          <p>Loading anesthesists...</p>
        ) : anesthesists.length === 0 ? (
          <p>No anesthesists found.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Specialization</th>
                <th>License #</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {anesthesists.map((anesthesist) => (
                <tr key={anesthesist._id || anesthesist.id}>
                  <td>{anesthesist.name}</td>
                  <td>{anesthesist.email}</td>
                  <td>{anesthesist.phone || 'N/A'}</td>
                  <td>{anesthesist.specialization || 'N/A'}</td>
                  <td>{anesthesist.licenseNumber || 'N/A'}</td>
                  <td className="actions">
                    <button
                      onClick={() => startEdit(anesthesist)}
                      className="edit-btn"
                      disabled={loading}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(anesthesist._id || anesthesist.id)}
                      className="delete-btn"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AnesthesistList;
