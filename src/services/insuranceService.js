import api from './api';

/**
 * Insurance Service - Handles all insurance-related API calls
 */

const insuranceService = {
  /**
   * Create a new insurance
   * @param {Object} insuranceData - Insurance data to create
   * @returns {Promise} - Created insurance data
   */
  createInsurance: async (insuranceData) => {
    try {
      const response = await api.post('/insurances', insuranceData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get all insurances
   * @param {Object} params - Query parameters (page, limit, q, etc.)
   * @returns {Promise} - Paginated insurances response
   */
  getInsurances: async (params = {}) => {
    try {
      const response = await api.get('/insurances', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get a single insurance by ID
   * @param {string|number} id - Insurance ID
   * @returns {Promise} - Insurance data
   */
  getInsuranceById: async (id) => {
    try {
      const response = await api.get(`/insurances/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update an insurance by ID (PUT - full update)
   * @param {string|number} id - Insurance ID
   * @param {Object} insuranceData - Updated insurance data
   * @returns {Promise} - Updated insurance data
   */
  updateInsurance: async (id, insuranceData) => {
    try {
      const response = await api.put(`/insurances/${id}`, insuranceData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Partially update an insurance by ID (PATCH - partial update)
   * @param {string|number} id - Insurance ID
   * @param {Object} insuranceData - Partial insurance data to update
   * @returns {Promise} - Updated insurance data
   */
  patchInsurance: async (id, insuranceData) => {
    try {
      const response = await api.patch(`/insurances/${id}`, insuranceData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete an insurance by ID
   * @param {string|number} id - Insurance ID
   * @returns {Promise} - Deletion confirmation
   */
  deleteInsurance: async (id) => {
    try {
      const response = await api.delete(`/insurances/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default insuranceService;
