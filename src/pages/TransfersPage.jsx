import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import AccountService from '../services/AccountService';
import TransferForm from '../components/TransferForm';
import SuccessMessage from '../components/SuccessMessage';
import ErrorMessage from '../components/ErrorMessage';
import styles from './TransfersPage.module.css';

/**
 * Transfers Page
 *
 * Dedicated page for performing money transfers between accounts:
 * - Transfer form with source account, destination account, and amount
 * - Success message after transfer completion
 * - Links to view updated account details
 *
 * This page provides a focused, distraction-free interface for transfers.
 * Transfers create transaction records in both source and destination accounts.
 */
function TransfersPage() {
  const [customerId, setCustomerId] = useState(null);
  const [accounts, setAccounts] = useState(null);
  const [transferComplete, setTransferComplete] = useState(false);
  const [transferError, setTransferError] = useState(null);
  const [lastTransfer, setLastTransfer] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = () => {
      try {
        const currentUser = AuthService.getCurrentUser();
        if (!currentUser) {
          navigate('/');
          return;
        }

        setCustomerId(currentUser.id);
        const customerAccounts = AccountService.getAccounts(currentUser.id);
        setAccounts(customerAccounts);
      } catch (error) {
        console.error('Failed to load accounts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  const handleTransferSuccess = (balances) => {
    // Reload accounts to get updated balances
    const customerAccounts = AccountService.getAccounts(customerId);
    setAccounts(customerAccounts);

    setLastTransfer({
      sourceAccount: Object.keys(balances)[0],
      destinationAccount: Object.keys(balances)[1],
    });
    setTransferComplete(true);
    setTransferError(null);

    // Reset success message after 5 seconds
    setTimeout(() => {
      setTransferComplete(false);
      setLastTransfer(null);
    }, 5000);
  };

  const handleTransferError = (error) => {
    setTransferError(error);
    setTransferComplete(false);

    // Clear error after 5 seconds
    setTimeout(() => {
      setTransferError(null);
    }, 5000);
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.loading}>Loading...</div>
        </div>
      </div>
    );
  }

  if (!customerId || !accounts) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.error}>Unable to load account data</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Transfer Funds</h1>
          <p className={styles.subtitle}>
            Move money between your checking and savings accounts
          </p>
        </div>

        {transferComplete && lastTransfer && (
          <div className={styles.successSection}>
            <SuccessMessage message="Transfer completed successfully!" />
            <div className={styles.viewLinks}>
              <Link
                to={`/accounts/${lastTransfer.sourceAccount}`}
                className={styles.viewLink}
              >
                View
                {' '}
                {lastTransfer.sourceAccount}
                {' '}
                account →
              </Link>
              <Link
                to={`/accounts/${lastTransfer.destinationAccount}`}
                className={styles.viewLink}
              >
                View
                {' '}
                {lastTransfer.destinationAccount}
                {' '}
                account →
              </Link>
            </div>
          </div>
        )}

        {transferError && (
          <div className={styles.errorSection}>
            <ErrorMessage message={transferError} />
          </div>
        )}

        <div className={styles.formSection}>
          <TransferForm
            customerId={customerId}
            accounts={accounts}
            onTransferSuccess={handleTransferSuccess}
            onTransferError={handleTransferError}
          />
        </div>

        <div className={styles.helpSection}>
          <h3 className={styles.helpTitle}>Need Help?</h3>
          <ul className={styles.helpList}>
            <li>Transfers are instant and free between your accounts</li>
            <li>You can transfer any amount up to your available balance</li>
            <li>Transaction history will be updated immediately after transfer</li>
            <li>
              View your
              <Link to="/overview" className={styles.helpLink}>account overview</Link>
              {' '}
              to see updated balances
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TransfersPage;
