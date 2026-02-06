import api from './api';

/**
 * Surgeon Service - Handles all surgeon-related API calls
 */

const surgeonService = {
  /**
   * Create a new surgeon
   * @param {Object} surgeonData - Surgeon data to create
   * @returns {Promise} - Created surgeon data
   */
  createSurgeon: async (surgeonData) => {
    try {
      const response = await api.post('/surgeons', surgeonData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get all surgeons
   * @param {Object} params - Query parameters (page, limit, q, etc.)
   * @returns {Promise} - Paginated surgeons response
   */
  getSurgeons: async (params = {}) => {
    try {
      const response = await api.get('/surgeons', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get a single surgeon by ID
   * @param {string|number} id - Surgeon ID
   * @returns {Promise} - Surgeon data
   */
  getSurgeonById: async (id) => {
    try {
      const response = await api.get(`/surgeons/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update a surgeon by ID (PUT - full update)
   * @param {string|number} id - Surgeon ID
   * @param {Object} surgeonData - Updated surgeon data
   * @returns {Promise} - Updated surgeon data
   */
  updateSurgeon: async (id, surgeonData) => {
    try {
      const response = await api.put(`/surgeons/${id}`, surgeonData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Partially update a surgeon by ID (PATCH - partial update)
   * @param {string|number} id - Surgeon ID
   * @param {Object} surgeonData - Partial surgeon data to update
   * @returns {Promise} - Updated surgeon data
   */
  patchSurgeon: async (id, surgeonData) => {
    try {
      const response = await api.patch(`/surgeons/${id}`, surgeonData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete a surgeon by ID
   * @param {string|number} id - Surgeon ID
   * @returns {Promise} - Deletion confirmation
   */
  deleteSurgeon: async (id) => {
    try {
      const response = await api.delete(`/surgeons/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default surgeonService;
