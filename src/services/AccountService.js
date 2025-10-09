import { mockAccounts } from '../data/mockAccounts';

const STORAGE_KEY = 'lendyr_account_balances';

/**
 * AccountService - Manages account balance retrieval and updates
 * Uses localStorage to persist balance changes during the session
 */
export const AccountService = {
  /**
   * Get all accounts for a specific customer
   * @param {string} customerId - The customer's unique identifier
   * @returns {Object|null} Object with checking and savings accounts, or null if not found
   */
  getAccounts(customerId) {
    if (!customerId) {
      return null;
    }

    // First check if we have persisted balances in localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const allBalances = JSON.parse(stored);
        if (allBalances[customerId]) {
          return allBalances[customerId];
        }
      } catch (error) {
        console.error('Error parsing stored balances:', error);
      }
    }

    // Fall back to mock data
    return mockAccounts[customerId] || null;
  },

  /**
   * Get balance for a specific account type
   * @param {string} customerId - The customer's unique identifier
   * @param {string} accountType - Either 'checking' or 'savings'
   * @returns {number|null} The account balance, or null if not found
   */
  getBalance(customerId, accountType) {
    const accounts = this.getAccounts(customerId);
    if (!accounts || !accounts[accountType]) {
      return null;
    }
    return accounts[accountType].balance;
  },

  /**
   * Update the balance for a specific account
   * @param {string} customerId - The customer's unique identifier
   * @param {string} accountType - Either 'checking' or 'savings'
   * @param {number} newBalance - The new balance amount
   * @returns {boolean} True if update was successful, false otherwise
   */
  updateBalance(customerId, accountType, newBalance) {
    if (!customerId || !accountType || typeof newBalance !== 'number') {
      return false;
    }

    // Get current accounts (from storage or mock data)
    const accounts = this.getAccounts(customerId);
    if (!accounts || !accounts[accountType]) {
      return false;
    }

    // Get all stored balances
    const stored = localStorage.getItem(STORAGE_KEY);
    let allBalances = {};
    if (stored) {
      try {
        allBalances = JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing stored balances:', error);
      }
    }

    // Initialize customer balances if not present
    if (!allBalances[customerId]) {
      allBalances[customerId] = JSON.parse(JSON.stringify(mockAccounts[customerId]));
    }

    // Update the specific account balance
    allBalances[customerId][accountType].balance = newBalance;

    // Persist to localStorage
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allBalances));
      return true;
    } catch (error) {
      console.error('Error saving balances:', error);
      return false;
    }
  },
};

export default AccountService;
