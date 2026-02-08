import React, { useState, useEffect } from 'react';
import { insuranceService } from '../services';
import './ManagementPage.css';

function InsuranceManagement({ canDelete = true }) {
  const [insurances, setInsurances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    policyNumber: '',
    coverageDetails: '',
    contact: '',
  });

  useEffect(() => {
    fetchInsurances();
  }, []);

  const fetchInsurances = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await insuranceService.getInsurances();
      setInsurances(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError('Failed to fetch insurances');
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
        const updated = await insuranceService.updateInsurance(editingId, formData);
        setInsurances(insurances.map(i => (i._id || i.id) === editingId ? updated : i));
      } else {
        const created = await insuranceService.createInsurance(formData);
        setInsurances([created, ...insurances]);
      }
      
      resetForm();
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (insurance) => {
    setEditingId(insurance._id || insurance.id);
    setFormData({
      name: insurance.name || '',
      policyNumber: insurance.policyNumber || '',
      coverageDetails: insurance.coverageDetails || '',
      contact: insurance.contact || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this insurance?')) return;
    
    setLoading(true);
    try {
      await insuranceService.deleteInsurance(id);
      setInsurances(insurances.filter(i => (i._id || i.id) !== id));
    } catch (err) {
      setError('Failed to delete insurance');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', policyNumber: '', coverageDetails: '', contact: '' });
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div>
          <h2>Insurance Management</h2>
          <p>{insurances.length} insurance providers registered</p>
        </div>
        <button className="btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : '+ Add Insurance'}
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {showForm && (
        <div className="form-card">
          <h3>{editingId ? 'Edit Insurance' : 'Add New Insurance'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-col">
                <label>Insurance Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="e.g., Blue Cross Blue Shield" />
              </div>
              <div className="form-col">
                <label>Policy Number *</label>
                <input type="text" name="policyNumber" value={formData.policyNumber} onChange={handleInputChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Contact</label>
                <input type="text" name="contact" value={formData.contact} onChange={handleInputChange} placeholder="Phone or Email" />
              </div>
              <div className="form-col">
                <label>Coverage Details</label>
                <input type="text" name="coverageDetails" value={formData.coverageDetails} onChange={handleInputChange} placeholder="e.g., Full Coverage, Partial" />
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
        {loading && !insurances.length ? (
          <div className="loading-state">Loading insurances...</div>
        ) : insurances.length === 0 ? (
          <div className="empty-state">No insurance providers found. Add your first insurance.</div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Policy Number</th>
                  <th>Insurance Name</th>
                  <th>Coverage Details</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {insurances.map((insurance) => (
                  <tr key={insurance._id || insurance.id}>
                    <td className="policy-number">{insurance.policyNumber}</td>
                    <td className="name">{insurance.name}</td>
                    <td>{insurance.coverageDetails || 'N/A'}</td>
                    <td>{insurance.contact || 'N/A'}</td>
                    <td className="actions">
                      <button className="btn-icon edit" onClick={() => handleEdit(insurance)} title="Edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </button>
                      {canDelete && (
                        <button className="btn-icon delete" onClick={() => handleDelete(insurance._id || insurance.id)} title="Delete">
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

export default InsuranceManagement;
