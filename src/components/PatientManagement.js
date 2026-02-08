import React, { useState, useEffect } from 'react';
import { patientService, surgeonService, anesthesistService, insuranceService } from '../services';
import './ManagementPage.css';

function PatientManagement({ canDelete = true }) {
  const [patients, setPatients] = useState([]);
  const [surgeons, setSurgeons] = useState([]);
  const [anesthesists, setAnesthesists] = useState([]);
  const [insurances, setInsurances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    age: '',
    gender: 'unknown',
    MRN: '',
    ASAClass: '',
    dateOfOperation: '',
    typeOfAnaesthesia: '',
    diagnosis: '',
    procedures: '',
    surgicalSpeciality: '',
    timeFrom: '',
    timeTo: '',
    surgeryType: '',
    surgeryCategory: '',
    remarks: '',
    surgeon_id: '',
    anesthesist_id: '',
    insurance_id: '',
  });

  useEffect(() => {
    fetchPatients();
    fetchDropdownData();
  }, []);

  const fetchDropdownData = async () => {
    try {
      const [surgeonsData, anesthesistsData, insurancesData] = await Promise.all([
        surgeonService.getSurgeons(),
        anesthesistService.getAnesthesists(),
        insuranceService.getInsurances(),
      ]);
      setSurgeons(Array.isArray(surgeonsData) ? surgeonsData : surgeonsData.items || []);
      setAnesthesists(Array.isArray(anesthesistsData) ? anesthesistsData : anesthesistsData.items || []);
      setInsurances(Array.isArray(insurancesData) ? insurancesData : insurancesData.items || []);
    } catch (err) {
      console.error('Error fetching dropdown data:', err);
    }
  };

  const fetchPatients = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await patientService.getPatients();
      setPatients(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError('Failed to fetch patients');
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
      const submitData = {
        ...formData,
        age: formData.age ? parseInt(formData.age) : undefined,
        procedures: formData.procedures ? formData.procedures.split(',').map(p => p.trim()) : [],
      };

      if (editingId) {
        const updated = await patientService.updatePatient(editingId, submitData);
        setPatients(patients.map(p => (p._id || p.id) === editingId ? updated : p));
      } else {
        const created = await patientService.createPatient(submitData);
        setPatients([created, ...patients]);
      }
      
      resetForm();
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (patient) => {
    setEditingId(patient._id || patient.id);
    setFormData({
      name: patient.name || '',
      address: patient.address || '',
      age: patient.age || '',
      gender: patient.gender || 'unknown',
      MRN: patient.MRN || '',
      ASAClass: patient.ASAClass || '',
      dateOfOperation: patient.dateOfOperation ? patient.dateOfOperation.split('T')[0] : '',
      typeOfAnaesthesia: patient.typeOfAnaesthesia || '',
      diagnosis: patient.diagnosis || '',
      procedures: Array.isArray(patient.procedures) ? patient.procedures.join(', ') : '',
      surgicalSpeciality: patient.surgicalSpeciality || '',
      timeFrom: patient.timeFrom || '',
      timeTo: patient.timeTo || '',
      surgeryType: patient.surgeryType || '',
      surgeryCategory: patient.surgeryCategory || '',
      remarks: patient.remarks || '',
      surgeon_id: patient.surgeon_id || '',
      anesthesist_id: patient.anesthesist_id || '',
      insurance_id: patient.insurance_id || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    
    setLoading(true);
    try {
      await patientService.deletePatient(id);
      setPatients(patients.filter(p => (p._id || p.id) !== id));
    } catch (err) {
      setError('Failed to delete patient');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '', address: '', age: '', gender: 'unknown', MRN: '', ASAClass: '',
      dateOfOperation: '', typeOfAnaesthesia: '', diagnosis: '', procedures: '',
      surgicalSpeciality: '', timeFrom: '', timeTo: '', surgeryType: '',
      surgeryCategory: '', remarks: '', surgeon_id: '', anesthesist_id: '', insurance_id: '',
    });
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div>
          <h2>Patient Management</h2>
          <p>{patients.length} patients registered</p>
        </div>
        <button className="btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : '+ Add Patient'}
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {showForm && (
        <div className="form-card">
          <h3>{editingId ? 'Edit Patient' : 'Add New Patient'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-col">
                <label>Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-col">
                <label>MRN (Medical Record Number) *</label>
                <input type="text" name="MRN" value={formData.MRN} onChange={handleInputChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Age</label>
                <input type="number" name="age" value={formData.age} onChange={handleInputChange} min="0" />
              </div>
              <div className="form-col">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleInputChange}>
                  <option value="unknown">Unknown</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-col">
                <label>ASA Class</label>
                <input type="text" name="ASAClass" value={formData.ASAClass} onChange={handleInputChange} placeholder="I, II, III, IV, V" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleInputChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Date of Operation</label>
                <input type="date" name="dateOfOperation" value={formData.dateOfOperation} onChange={handleInputChange} />
              </div>
              <div className="form-col">
                <label>Time From</label>
                <input type="time" name="timeFrom" value={formData.timeFrom} onChange={handleInputChange} />
              </div>
              <div className="form-col">
                <label>Time To</label>
                <input type="time" name="timeTo" value={formData.timeTo} onChange={handleInputChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Type of Anaesthesia</label>
                <input type="text" name="typeOfAnaesthesia" value={formData.typeOfAnaesthesia} onChange={handleInputChange} placeholder="General, Regional, Local" />
              </div>
              <div className="form-col">
                <label>Surgical Speciality</label>
                <input type="text" name="surgicalSpeciality" value={formData.surgicalSpeciality} onChange={handleInputChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Surgery Type</label>
                <input type="text" name="surgeryType" value={formData.surgeryType} onChange={handleInputChange} />
              </div>
              <div className="form-col">
                <label>Surgery Category</label>
                <input type="text" name="surgeryCategory" value={formData.surgeryCategory} onChange={handleInputChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col full-width">
                <label>Diagnosis</label>
                <textarea name="diagnosis" value={formData.diagnosis} onChange={handleInputChange} rows="2" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col full-width">
                <label>Procedures (comma-separated)</label>
                <input type="text" name="procedures" value={formData.procedures} onChange={handleInputChange} placeholder="Procedure 1, Procedure 2" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label>Surgeon</label>
                <select name="surgeon_id" value={formData.surgeon_id} onChange={handleInputChange}>
                  <option value="">Select Surgeon</option>
                  {surgeons.map(s => (
                    <option key={s._id || s.id} value={s._id || s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-col">
                <label>Anesthesist</label>
                <select name="anesthesist_id" value={formData.anesthesist_id} onChange={handleInputChange}>
                  <option value="">Select Anesthesist</option>
                  {anesthesists.map(a => (
                    <option key={a._id || a.id} value={a._id || a.id}>{a.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-col">
                <label>Insurance</label>
                <select name="insurance_id" value={formData.insurance_id} onChange={handleInputChange}>
                  <option value="">Select Insurance</option>
                  {insurances.map(i => (
                    <option key={i._id || i.id} value={i._id || i.id}>{i.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-col full-width">
                <label>Remarks</label>
                <textarea name="remarks" value={formData.remarks} onChange={handleInputChange} rows="2" />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Saving...' : (editingId ? 'Update Patient' : 'Create Patient')}
              </button>
              <button type="button" className="btn-secondary" onClick={() => { resetForm(); setShowForm(false); }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        {loading && !patients.length ? (
          <div className="loading-state">Loading patients...</div>
        ) : patients.length === 0 ? (
          <div className="empty-state">No patients found. Create your first patient.</div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>MRN</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Diagnosis</th>
                  <th>Operation Date</th>
                  <th>Surgery Type</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient._id || patient.id}>
                    <td className="mrn">{patient.MRN}</td>
                    <td className="name">{patient.name}</td>
                    <td>{patient.age || 'N/A'}</td>
                    <td><span className="badge">{patient.gender}</span></td>
                    <td className="diagnosis">{patient.diagnosis || 'N/A'}</td>
                    <td>{patient.dateOfOperation ? new Date(patient.dateOfOperation).toLocaleDateString() : 'N/A'}</td>
                    <td>{patient.surgeryType || 'N/A'}</td>
                    <td className="actions">
                      <button className="btn-icon edit" onClick={() => handleEdit(patient)} title="Edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </button>
                      {canDelete && (
                        <button className="btn-icon delete" onClick={() => handleDelete(patient._id || patient.id)} title="Delete">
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

export default PatientManagement;
