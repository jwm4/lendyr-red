import { useState } from 'react';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-named-as-default
import TransferService from '../services/TransferService';
import { formatCurrency } from '../utils/formatCurrency';
import styles from './TransferForm.module.css';

/**
 * TransferForm - Form for transferring money between accounts
 * @param {Object} props
 * @param {string} props.customerId - The customer's unique identifier
 * @param {Object} props.accounts - Object with checking and savings account data
 * @param {Function} props.onTransferSuccess - Callback when transfer succeeds
 * @param {Function} props.onTransferError - Callback when transfer fails
 */
function TransferForm({
  customerId, accounts, onTransferSuccess, onTransferError,
}) {
  const [fromAccount, setFromAccount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Convert amount to number
    const transferAmount = parseFloat(amount);

    // Execute the transfer
    const result = TransferService.executeTransfer(
      customerId,
      fromAccount,
      toAccount,
      transferAmount,
    );

    setIsSubmitting(false);

    if (result.success) {
      // Clear form
      setFromAccount('');
      setToAccount('');
      setAmount('');

      // Notify parent component
      onTransferSuccess(result.balances);
    } else {
      // Notify parent component of error
      onTransferError(result.error);
    }
  };

  const isFormValid = fromAccount && toAccount && amount && parseFloat(amount) > 0;

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.formTitle}>Transfer Money</h3>

      <div className={styles.formGroup}>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="fromAccount" className={styles.label}>
          From Account
        </label>
        <select
          id="fromAccount"
          className={styles.select}
          value={fromAccount}
          onChange={(e) => setFromAccount(e.target.value)}
          required
          disabled={isSubmitting}
        >
          <option value="">Select account...</option>
          {accounts.checking && (
            <option value="checking">
              Checking -
              {' '}
              {formatCurrency(accounts.checking.balance)}
            </option>
          )}
          {accounts.savings && (
            <option value="savings">
              Savings -
              {' '}
              {formatCurrency(accounts.savings.balance)}
            </option>
          )}
        </select>
      </div>

      <div className={styles.formGroup}>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="toAccount" className={styles.label}>
          To Account
        </label>
        <select
          id="toAccount"
          className={styles.select}
          value={toAccount}
          onChange={(e) => setToAccount(e.target.value)}
          required
          disabled={isSubmitting}
        >
          <option value="">Select account...</option>
          {accounts.checking && fromAccount !== 'checking' && (
            <option value="checking">
              Checking -
              {' '}
              {formatCurrency(accounts.checking.balance)}
            </option>
          )}
          {accounts.savings && fromAccount !== 'savings' && (
            <option value="savings">
              Savings -
              {' '}
              {formatCurrency(accounts.savings.balance)}
            </option>
          )}
        </select>
      </div>

      <div className={styles.formGroup}>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="amount" className={styles.label}>
          Amount
        </label>
        <div className={styles.inputWrapper}>
          <span className={styles.currencySymbol}>$</span>
          <input
            type="number"
            id="amount"
            className={styles.input}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={!isFormValid || isSubmitting}
      >
        {isSubmitting ? 'Processing...' : 'Transfer'}
      </button>
    </form>
  );
}

TransferForm.propTypes = {
  customerId: PropTypes.string.isRequired,
  accounts: PropTypes.shape({
    checking: PropTypes.shape({
      id: PropTypes.string,
      accountType: PropTypes.string,
      balance: PropTypes.number,
      accountNumber: PropTypes.string,
    }),
    savings: PropTypes.shape({
      id: PropTypes.string,
      accountType: PropTypes.string,
      balance: PropTypes.number,
      accountNumber: PropTypes.string,
    }),
  }).isRequired,
  onTransferSuccess: PropTypes.func.isRequired,
  onTransferError: PropTypes.func.isRequired,
};

export default TransferForm;
