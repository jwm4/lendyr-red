import { mockCustomers } from '../data/mockCustomers';

/**
 * Authentication Service
 * Handles customer login, logout, and session management using localStorage
 */

const STORAGE_KEY = 'lendyr_current_user';

export const AuthService = {
  /**
   * Authenticate a customer with username and password
   */
  async login(username, password) {
    if (!username || !password) {
      return {
        success: false,
        customer: null,
        error: 'Username and password are required',
      };
    }

    const customer = mockCustomers.find((c) => c.username === username);

    if (!customer || customer.password !== password) {
      return {
        success: false,
        customer: null,
        error: 'Invalid username or password',
      };
    }

    localStorage.setItem(STORAGE_KEY, customer.id);

    return {
      success: true,
      customer,
      error: null,
    };
  },

  /**
   * Log out the current customer
   */
  logout() {
    localStorage.removeItem(STORAGE_KEY);
  },

  /**
   * Get the currently authenticated customer
   */
  getCurrentUser() {
    const customerId = localStorage.getItem(STORAGE_KEY);
    if (!customerId) return null;

    return mockCustomers.find((c) => c.id === customerId) || null;
  },

  /**
   * Check if a user is authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem(STORAGE_KEY);
  },
};

export default AuthService;
