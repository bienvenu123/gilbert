import api from './api';

/**
 * Anesthesist Service - Handles all anesthesist-related API calls
 */

const anesthesistService = {
  /**
   * Create a new anesthesist
   * @param {Object} anesthesistData - Anesthesist data to create
   * @returns {Promise} - Created anesthesist data
   */
  createAnesthesist: async (anesthesistData) => {
    try {
      const response = await api.post('/anesthesists', anesthesistData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get all anesthesists
   * @param {Object} params - Query parameters (page, limit, q, etc.)
   * @returns {Promise} - Paginated anesthesists response
   */
  getAnesthesists: async (params = {}) => {
    try {
      const response = await api.get('/anesthesists', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get a single anesthesist by ID
   * @param {string|number} id - Anesthesist ID
   * @returns {Promise} - Anesthesist data
   */
  getAnesthesistById: async (id) => {
    try {
      const response = await api.get(`/anesthesists/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update an anesthesist by ID (PUT - full update)
   * @param {string|number} id - Anesthesist ID
   * @param {Object} anesthesistData - Updated anesthesist data
   * @returns {Promise} - Updated anesthesist data
   */
  updateAnesthesist: async (id, anesthesistData) => {
    try {
      const response = await api.put(`/anesthesists/${id}`, anesthesistData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Partially update an anesthesist by ID (PATCH - partial update)
   * @param {string|number} id - Anesthesist ID
   * @param {Object} anesthesistData - Partial anesthesist data to update
   * @returns {Promise} - Updated anesthesist data
   */
  patchAnesthesist: async (id, anesthesistData) => {
    try {
      const response = await api.patch(`/anesthesists/${id}`, anesthesistData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete an anesthesist by ID
   * @param {string|number} id - Anesthesist ID
   * @returns {Promise} - Deletion confirmation
   */
  deleteAnesthesist: async (id) => {
    try {
      const response = await api.delete(`/anesthesists/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default anesthesistService;
