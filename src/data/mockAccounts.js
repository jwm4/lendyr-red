/**
 * Mock Account Data
 *
 * This file contains demo account data for checking and savings accounts.
 * Balances can be updated via transfers and persisted in localStorage.
 */

export const mockAccounts = {
  'cust-001': {
    checking: {
      id: 'acct-001-checking',
      customerId: 'cust-001',
      accountType: 'checking',
      balance: 2543.67,
      accountNumber: '****1234',
    },
    savings: {
      id: 'acct-001-savings',
      customerId: 'cust-001',
      accountType: 'savings',
      balance: 10891.24,
      accountNumber: '****5678',
    },
  },
  'cust-002': {
    checking: {
      id: 'acct-002-checking',
      customerId: 'cust-002',
      accountType: 'checking',
      balance: 1587.50,
      accountNumber: '****2345',
    },
    savings: {
      id: 'acct-002-savings',
      customerId: 'cust-002',
      accountType: 'savings',
      balance: 5420.89,
      accountNumber: '****6789',
    },
  },
};

export default mockAccounts;
