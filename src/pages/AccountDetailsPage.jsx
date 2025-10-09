import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/AuthService';
import AccountService from '../services/AccountService';
import TransactionService from '../services/TransactionService';
import TransactionList from '../components/TransactionList';
import { formatCurrency } from '../utils/formatCurrency';
import styles from './AccountDetailsPage.module.css';

/**
 * Account Details Page
 *
 * Displays detailed information for a specific account:
 * - Account name, masked account number, and current balance
 * - List of recent transactions (15-20 transactions)
 * - Transaction history with dates, descriptions, amounts, and balances
 *
 * Generates demo transactions on first load if none exist.
 * URL parameter :accountType determines which account to display (checking or savings).
 */
function AccountDetailsPage() {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { accountType } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadAccountDetails = () => {
      try {
        setLoading(true);
        setError(null);

        // Get current user
        const customerId = AuthService.getCurrentUser()?.id;
        if (!customerId) {
          navigate('/');
          return;
        }

        // Validate account type
        if (!['checking', 'savings'].includes(accountType)) {
          setError(`Invalid account type: ${accountType}`);
          setLoading(false);
          return;
        }

        // Get accounts (returns object with checking/savings keys)
        const accountsObj = AccountService.getAccounts(customerId);
        if (!accountsObj) {
          setError('Unable to load accounts');
          setLoading(false);
          return;
        }

        // Access account directly from object
        const selectedAccount = accountsObj[accountType];

        if (!selectedAccount) {
          setError(`${accountType} account not found`);
          setLoading(false);
          return;
        }

        setAccount(selectedAccount);

        // Get transactions
        let accountTransactions = TransactionService.getTransactions(selectedAccount.id);

        // If no transactions exist, generate demo transactions
        if (accountTransactions.length === 0) {
          accountTransactions = TransactionService.generateDemoTransactions(
            customerId,
            selectedAccount.id,
          );
        }

        setTransactions(accountTransactions);
      } catch (err) {
        console.error('Failed to load account details:', err);
        setError('Failed to load account details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadAccountDetails();
  }, [accountType, navigate]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <div className={styles.loadingSpinner} />
          <p>Loading account details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.page}>
        <div className={styles.error}>
          <h2 className={styles.errorTitle}>Error</h2>
          <p className={styles.errorMessage}>{error}</p>
          <Link to="/overview" className={styles.backLink}>
            ← Back to Account Overview
          </Link>
        </div>
      </div>
    );
  }

  if (!account) {
    return (
      <div className={styles.page}>
        <div className={styles.error}>
          <h2 className={styles.errorTitle}>Account Not Found</h2>
          <p className={styles.errorMessage}>
            The requested account could not be found.
          </p>
          <Link to="/overview" className={styles.backLink}>
            ← Back to Account Overview
          </Link>
        </div>
      </div>
    );
  }

  const accountTypeLabel = account.accountType === 'checking' ? 'Checking Account' : 'Savings Account';

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb Navigation */}
        <div className={styles.breadcrumb}>
          <Link to="/overview" className={styles.breadcrumbLink}>
            Account Overview
          </Link>
          <span className={styles.breadcrumbSeparator}>›</span>
          <span className={styles.breadcrumbCurrent}>{accountTypeLabel}</span>
        </div>

        {/* Account Summary Section */}
        <div className={styles.accountSummary}>
          <div className={styles.accountHeader}>
            <div className={styles.accountInfo}>
              <h1 className={styles.accountTitle}>{accountTypeLabel}</h1>
              <span className={styles.accountNumber}>
                Account ••••
                {account.accountNumber.slice(-4)}
              </span>
            </div>
            <div className={styles.balanceContainer}>
              <span className={styles.balanceLabel}>Current Balance</span>
              <span className={styles.balance}>{formatCurrency(account.balance)}</span>
            </div>
          </div>
        </div>

        {/* Transaction History Section */}
        <TransactionList transactions={transactions} />
      </div>
    </div>
  );
}

export default AccountDetailsPage;
