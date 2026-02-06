import api from './api';

/**
 * Patient Service - Handles all patient-related API calls
 */

const patientService = {
  /**
   * Create a new patient
   * @param {Object} patientData - Patient data to create
   * @returns {Promise} - Created patient data
   */
  createPatient: async (patientData) => {
    try {
      const response = await api.post('/patients', patientData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get all patients
   * @param {Object} params - Query parameters (page, limit, q, etc.)
   * @returns {Promise} - Paginated patients response
   */
  getPatients: async (params = {}) => {
    try {
      const response = await api.get('/patients', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get a single patient by ID
   * @param {string|number} id - Patient ID
   * @returns {Promise} - Patient data
   */
  getPatientById: async (id) => {
    try {
      const response = await api.get(`/patients/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update a patient by ID (PUT - full update)
   * @param {string|number} id - Patient ID
   * @param {Object} patientData - Updated patient data
   * @returns {Promise} - Updated patient data
   */
  updatePatient: async (id, patientData) => {
    try {
      const response = await api.put(`/patients/${id}`, patientData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Partially update a patient by ID (PATCH - partial update)
   * @param {string|number} id - Patient ID
   * @param {Object} patientData - Partial patient data to update
   * @returns {Promise} - Updated patient data
   */
  patchPatient: async (id, patientData) => {
    try {
      const response = await api.patch(`/patients/${id}`, patientData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete a patient by ID
   * @param {string|number} id - Patient ID
   * @returns {Promise} - Deletion confirmation
   */
  deletePatient: async (id) => {
    try {
      const response = await api.delete(`/patients/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default patientService;
