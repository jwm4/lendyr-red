import AccountService from './AccountService';

/**
 * Transaction Service
 * Manages demo transaction data generation, retrieval, and storage in localStorage
 */

const STORAGE_KEY = 'lendyr_transactions';

// Transaction templates for realistic demo data
const TRANSACTION_TEMPLATES = [
  {
    description: 'Grocery Store Purchase', type: 'debit', minAmount: 15, maxAmount: 150, category: 'groceries',
  },
  {
    description: 'Gas Station', type: 'debit', minAmount: 30, maxAmount: 80, category: 'gas',
  },
  {
    description: 'Restaurant - Dinner', type: 'debit', minAmount: 25, maxAmount: 120, category: 'dining',
  },
  {
    description: 'Coffee Shop', type: 'debit', minAmount: 4, maxAmount: 15, category: 'dining',
  },
  {
    description: 'Online Purchase', type: 'debit', minAmount: 20, maxAmount: 300, category: 'shopping',
  },
  {
    description: 'Utility Bill Payment', type: 'debit', minAmount: 50, maxAmount: 200, category: 'bills',
  },
  {
    description: 'Rent Payment', type: 'debit', minAmount: 800, maxAmount: 2500, category: 'bills',
  },
  {
    description: 'ATM Withdrawal', type: 'debit', minAmount: 20, maxAmount: 200, category: 'cash',
  },
  {
    description: 'Paycheck Deposit', type: 'credit', minAmount: 2000, maxAmount: 5000, category: 'income',
  },
  {
    description: 'Interest Payment', type: 'credit', minAmount: 1, maxAmount: 20, category: 'income',
  },
  {
    description: 'Refund', type: 'credit', minAmount: 10, maxAmount: 100, category: 'income',
  },
];

export const TransactionService = {
  /**
   * Generate realistic demo transactions for an account
   * @param {string} customerId - Customer identifier
   * @param {string} accountId - Account identifier
   * @returns {Array} Array of generated transactions sorted newest first
   */
  generateDemoTransactions(customerId, accountId) {
    try {
      if (!customerId || !accountId) {
        throw new Error('Customer ID and Account ID are required');
      }

      // Get account to ensure it exists and get current balance
      const accountsObj = AccountService.getAccounts(customerId);
      if (!accountsObj) {
        throw new Error('Unable to load accounts');
      }

      // Find account by ID across all account types
      const accountsArray = Object.values(accountsObj);
      const account = accountsArray.find((a) => a.id === accountId);

      if (!account) {
        throw new Error('Account not found');
      }

      const targetBalance = account.balance;
      const numTransactions = Math.floor(Math.random() * 6) + 15; // 15-20 transactions

      const transactions = [];
      const now = new Date();

      // Generate transactions in reverse chronological order (newest first)
      // We'll calculate balance going backwards, then reverse
      for (let i = 0; i < numTransactions; i += 1) {
        // Random date in past 90 days
        const daysAgo = Math.floor(Math.random() * 90);
        const hoursAgo = Math.floor(Math.random() * 24);
        const minutesAgo = Math.floor(Math.random() * 60);

        const transactionDate = new Date(now);
        transactionDate.setDate(transactionDate.getDate() - daysAgo);
        transactionDate.setHours(transactionDate.getHours() - hoursAgo);
        transactionDate.setMinutes(transactionDate.getMinutes() - minutesAgo);

        // Select random template
        const templateIndex = Math.floor(Math.random() * TRANSACTION_TEMPLATES.length);
        const template = TRANSACTION_TEMPLATES[templateIndex];

        // Generate random amount within template range
        const range = template.maxAmount - template.minAmount;
        const amount = Math.random() * range + template.minAmount;
        const roundedAmount = Math.round(amount * 100) / 100; // Round to 2 decimals

        // Apply sign based on type
        const signedAmount = template.type === 'debit' ? -roundedAmount : roundedAmount;

        transactions.push({
          id: `txn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          accountId,
          date: transactionDate.toISOString(),
          description: template.description,
          amount: signedAmount,
          type: template.type,
          balance: 0, // Will be calculated later
          category: template.category,
        });
      }

      // Sort transactions chronologically (oldest first) for balance calculation
      transactions.sort((a, b) => new Date(a.date) - new Date(b.date));

      // Calculate running balance from oldest to newest
      // Start from a calculated starting balance
      const totalChange = transactions.reduce((sum, t) => sum + t.amount, 0);
      let calculatedBalance = targetBalance - totalChange;

      transactions.forEach((transaction) => {
        calculatedBalance += transaction.amount;
        // eslint-disable-next-line no-param-reassign
        transaction.balance = Math.round(calculatedBalance * 100) / 100;
      });

      // Sort by date (newest first) for display
      transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

      // Store in localStorage
      this.storeTransactions(accountId, transactions);

      return transactions;
    } catch (error) {
      console.error('Failed to generate demo transactions:', error);
      if (typeof localStorage === 'undefined') {
        console.warn('localStorage is unavailable');
        return [];
      }
      throw error;
    }
  },

  /**
   * Get transactions for a specific account
   * @param {string} accountId - Account identifier
   * @returns {Array} Array of transactions sorted newest first
   */
  getTransactions(accountId) {
    try {
      if (!accountId) {
        throw new Error('Account ID is required');
      }

      if (typeof localStorage === 'undefined') {
        console.warn('localStorage is unavailable');
        return [];
      }

      const allTransactionsJson = localStorage.getItem(STORAGE_KEY);
      if (!allTransactionsJson) {
        return [];
      }

      const allTransactions = JSON.parse(allTransactionsJson);
      return allTransactions[accountId] || [];
    } catch (error) {
      console.error('Failed to get transactions:', error);
      return [];
    }
  },

  /**
   * Add a new transaction to an account
   * @param {string} accountId - Account identifier
   * @param {Object} transactionData - Transaction data (without ID)
   * @returns {Object} The created transaction object
   */
  addTransaction(accountId, transactionData) {
    try {
      if (!accountId) {
        throw new Error('Account ID is required');
      }

      // Validate required fields
      const requiredFields = ['date', 'description', 'amount', 'type', 'balance'];
      const missingFields = requiredFields.filter((field) => !(field in transactionData));
      if (missingFields.length > 0) {
        throw new Error(`Missing required transaction fields: ${missingFields.join(', ')}`);
      }

      // Validate type
      if (!['debit', 'credit'].includes(transactionData.type)) {
        throw new Error('Transaction type must be "debit" or "credit"');
      }

      // Validate type/amount consistency
      if ((transactionData.type === 'debit' && transactionData.amount >= 0)
          || (transactionData.type === 'credit' && transactionData.amount <= 0)) {
        throw new Error('Transaction type must match amount sign');
      }

      // Generate unique ID
      const timestamp = Date.now();
      const random = Math.random().toString(36).substr(2, 9);
      const transactionId = `txn-${timestamp}-${random}`;

      // Create transaction object
      const transaction = {
        id: transactionId,
        accountId,
        ...transactionData,
      };

      // Get existing transactions
      const existingTransactions = this.getTransactions(accountId);

      // Add new transaction at the beginning (newest first)
      const updatedTransactions = [transaction, ...existingTransactions];

      // Enforce maximum limit (50 transactions)
      const limitedTransactions = updatedTransactions.slice(0, 50);

      // Store updated transactions
      this.storeTransactions(accountId, limitedTransactions);

      return transaction;
    } catch (error) {
      console.error('Failed to add transaction:', error);
      throw error;
    }
  },

  /**
   * Initialize transactions for all customer accounts
   * @param {string} customerId - Customer identifier
   * @returns {Object} Object with accountId keys mapping to transaction arrays
   */
  initializeTransactions(customerId) {
    try {
      if (!customerId) {
        throw new Error('Customer ID is required');
      }

      const accountsObj = AccountService.getAccounts(customerId);
      if (!accountsObj) {
        return {};
      }

      // Convert object to array
      const accountsArray = Object.values(accountsObj);
      if (accountsArray.length === 0) {
        return {};
      }

      const allTransactions = {};

      accountsArray.forEach((account) => {
        try {
          // Check if transactions already exist
          const existingTransactions = this.getTransactions(account.id);
          if (existingTransactions.length === 0) {
            // Generate new transactions
            const generated = this.generateDemoTransactions(customerId, account.id);
            allTransactions[account.id] = generated;
          } else {
            allTransactions[account.id] = existingTransactions;
          }
        } catch (error) {
          console.error(`Failed to initialize transactions for account ${account.id}:`, error);
        }
      });

      return allTransactions;
    } catch (error) {
      console.error('Failed to initialize transactions:', error);
      return {};
    }
  },

  /**
   * Internal: Store transactions for an account in localStorage
   * @private
   */
  storeTransactions(accountId, transactions) {
    try {
      if (typeof localStorage === 'undefined') {
        throw new Error('localStorage is unavailable');
      }

      // Get existing data
      const allTransactionsJson = localStorage.getItem(STORAGE_KEY) || '{}';
      const allTransactions = JSON.parse(allTransactionsJson);

      // Update for this account
      allTransactions[accountId] = transactions;

      // Save back to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allTransactions));
    } catch (error) {
      console.error('Failed to store transactions:', error);
      throw new Error('Failed to store transaction');
    }
  },
};

export default TransactionService;
