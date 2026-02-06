import api from './api';

/**
 * User Service - Handles all user-related API calls
 */

const userService = {
  /**
   * Create a new user
   * @param {Object} userData - User data to create
   * @returns {Promise} - Created user data
   */
  createUser: async (userData) => {
    try {
      const response = await api.post('/users', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get all users
   * @param {Object} params - Query parameters (page, limit, q, role)
   * @returns {Promise} - Paginated users response with items, page, limit, total, pages
   */
  getUsers: async (params = {}) => {
    try {
      const response = await api.get('/users', { params });
      // Backend returns: { items, page, limit, total, pages }
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get a single user by ID
   * @param {string|number} id - User ID
   * @returns {Promise} - User data
   */
  getUserById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Update a user by ID (PUT - full update)
   * @param {string|number} id - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise} - Updated user data
   */
  updateUser: async (id, userData) => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Partially update a user by ID (PATCH - partial update)
   * @param {string|number} id - User ID
   * @param {Object} userData - Partial user data to update
   * @returns {Promise} - Updated user data
   */
  patchUser: async (id, userData) => {
    try {
      const response = await api.patch(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Delete a user by ID
   * @param {string|number} id - User ID
   * @returns {Promise} - Deletion confirmation
   */
  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default userService;
