import api from './api';

/**
 * Authentication Service - Handles login, logout, and authentication
 */

const authService = {
  /**
   * Login user
   * @param {string} username - Username
   * @param {string} password - User password
   * @returns {Promise} - User data with role from backend
   */
  login: async (username, password) => {
    try {
      const loginData = { username, password };
      
      // Backend endpoint is /api/users/login
      const response = await api.post('/users/login', loginData);
      
      // Backend returns user object with role directly
      if (response.data) {
        // Validate that user has a role
        if (!response.data.role) {
          throw new Error('User role not found in response');
        }
        
        // Store user data
        localStorage.setItem('user', JSON.stringify(response.data));
        
        // Create a simple session token (you can enhance this with JWT later)
        localStorage.setItem('authToken', 'session_' + Date.now());
      }
      
      return { user: response.data };
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Register new user
   * @param {Object} userData - User registration data
   * @returns {Promise} - Created user and token
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      
      // Store token if provided
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  /**
   * Get current user from localStorage
   * @returns {Object|null} - Current user data
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Get user role
   * @returns {string|null} - User role
   */
  getUserRole: () => {
    const user = authService.getCurrentUser();
    return user?.role || null;
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} - True if authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },

  /**
   * Get auth token
   * @returns {string|null} - Auth token
   */
  getToken: () => {
    return localStorage.getItem('authToken');
  },
};

export default authService;
