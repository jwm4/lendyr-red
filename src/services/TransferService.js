// eslint-disable-next-line import/no-named-as-default
import AccountService from './AccountService';
import TransactionService from './TransactionService';

/**
 * TransferService - Manages money transfers between accounts
 */
export const TransferService = {
  /**
   * Validates a transfer request
   * @param {string} customerId - The customer's unique identifier
   * @param {string} fromAccount - Source account type ('checking' or 'savings')
   * @param {string} toAccount - Destination account type ('checking' or 'savings')
   * @param {number} amount - Amount to transfer
   * @returns {Object} Validation result with success flag and error message
   */
  validateTransfer(customerId, fromAccount, toAccount, amount) {
    // Validate customer ID
    if (!customerId) {
      return {
        success: false,
        error: 'Customer information is missing. Please log in again.',
      };
    }

    // Validate account types
    if (!fromAccount || !toAccount) {
      return {
        success: false,
        error: 'Please select both source and destination accounts.',
      };
    }

    if (fromAccount === toAccount) {
      return {
        success: false,
        error: 'Source and destination accounts must be different.',
      };
    }

    if (!['checking', 'savings'].includes(fromAccount) || !['checking', 'savings'].includes(toAccount)) {
      return {
        success: false,
        error: 'Invalid account type selected.',
      };
    }

    // Validate amount
    if (!amount || typeof amount !== 'number') {
      return {
        success: false,
        error: 'Please enter a valid transfer amount.',
      };
    }

    if (amount <= 0) {
      return {
        success: false,
        error: 'Transfer amount must be greater than zero.',
      };
    }

    // Check for reasonable decimal places (max 2)
    if (!Number.isInteger(amount * 100)) {
      return {
        success: false,
        error: 'Transfer amount cannot have more than two decimal places.',
      };
    }

    // Get source account balance
    const sourceBalance = AccountService.getBalance(customerId, fromAccount);
    if (sourceBalance === null) {
      return {
        success: false,
        error: 'Unable to retrieve account balance. Please try again.',
      };
    }

    // Check sufficient funds
    if (amount > sourceBalance) {
      return {
        success: false,
        error: 'Insufficient funds in source account.',
      };
    }

    // All validations passed
    return {
      success: true,
      error: null,
    };
  },

  /**
   * Executes a transfer between accounts
   * @param {string} customerId - The customer's unique identifier
   * @param {string} fromAccount - Source account type ('checking' or 'savings')
   * @param {string} toAccount - Destination account type ('checking' or 'savings')
   * @param {number} amount - Amount to transfer
   * @returns {Object} Transfer result with success flag, error message, and updated balances
   */
  executeTransfer(customerId, fromAccount, toAccount, amount) {
    // First validate the transfer
    const validation = this.validateTransfer(customerId, fromAccount, toAccount, amount);
    if (!validation.success) {
      return {
        success: false,
        error: validation.error,
        balances: null,
      };
    }

    // Get current balances
    const sourceBalance = AccountService.getBalance(customerId, fromAccount);
    const destBalance = AccountService.getBalance(customerId, toAccount);

    if (sourceBalance === null || destBalance === null) {
      return {
        success: false,
        error: 'Unable to retrieve account balances. Please try again.',
        balances: null,
      };
    }

    // Calculate new balances
    const newSourceBalance = sourceBalance - amount;
    const newDestBalance = destBalance + amount;

    // Update both account balances
    const sourceUpdated = AccountService.updateBalance(customerId, fromAccount, newSourceBalance);
    const destUpdated = AccountService.updateBalance(customerId, toAccount, newDestBalance);

    if (!sourceUpdated || !destUpdated) {
      return {
        success: false,
        error: 'Transfer failed. Please try again.',
        balances: null,
      };
    }

    // Create transaction records for both accounts
    try {
      // Get account objects to get account IDs (returns object with checking/savings keys)
      const accountsObj = AccountService.getAccounts(customerId);
      const sourceAccount = accountsObj ? accountsObj[fromAccount] : null;
      const destAccount = accountsObj ? accountsObj[toAccount] : null;

      if (sourceAccount && destAccount) {
        // Create debit transaction for source account
        TransactionService.addTransaction(sourceAccount.id, {
          date: new Date().toISOString(),
          description: `Transfer to ${toAccount}`,
          amount: -amount,
          type: 'debit',
          balance: newSourceBalance,
          category: 'transfer',
        });

        // Create credit transaction for destination account
        TransactionService.addTransaction(destAccount.id, {
          date: new Date().toISOString(),
          description: `Transfer from ${fromAccount}`,
          amount,
          type: 'credit',
          balance: newDestBalance,
          category: 'transfer',
        });
      }
    } catch (error) {
      // Log error but don't fail the transfer (demo behavior)
      console.error('Failed to create transaction records:', error);
    }

    // Transfer successful
    return {
      success: true,
      error: null,
      balances: {
        [fromAccount]: newSourceBalance,
        [toAccount]: newDestBalance,
      },
    };
  },
};

export default TransferService;
