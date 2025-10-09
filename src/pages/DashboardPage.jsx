import { useState, useEffect } from 'react';
import Header from '../components/Header';
import AccountCard from '../components/AccountCard';
import TransferForm from '../components/TransferForm';
import SuccessMessage from '../components/SuccessMessage';
import ErrorMessage from '../components/ErrorMessage';
// eslint-disable-next-line import/no-named-as-default
import AuthService from '../services/AuthService';
// eslint-disable-next-line import/no-named-as-default
import AccountService from '../services/AccountService';
import styles from './DashboardPage.module.css';

function DashboardPage() {
  const [customer, setCustomer] = useState(null);
  const [accounts, setAccounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const currentUser = AuthService.getCurrentUser();
    setCustomer(currentUser);

    if (currentUser) {
      const userAccounts = AccountService.getAccounts(currentUser.id);
      setAccounts(userAccounts);
    }

    setLoading(false);
  }, []);

  const handleTransferSuccess = () => {
    // Refresh account data
    if (customer) {
      const userAccounts = AccountService.getAccounts(customer.id);
      setAccounts(userAccounts);
    }

    setSuccessMessage('Transfer completed successfully!');
    setErrorMessage('');

    // Auto-dismiss success message after 5 seconds
    setTimeout(() => {
      setSuccessMessage('');
    }, 5000);
  };

  const handleTransferError = (error) => {
    setErrorMessage(error);
    setSuccessMessage('');
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <div className={styles.container}>
            <p className={styles.loading}>Loading your accounts...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h2 className={styles.welcome}>
            Welcome to Your Dashboard,
            {' '}
            {customer?.firstName}
            !
          </h2>

          {successMessage && (
            <SuccessMessage
              message={successMessage}
              onDismiss={() => setSuccessMessage('')}
            />
          )}

          {errorMessage && (
            <ErrorMessage
              message={errorMessage}
              onDismiss={() => setErrorMessage('')}
            />
          )}

          {accounts ? (
            <>
              <div className={styles.accountsGrid}>
                {accounts.checking && <AccountCard account={accounts.checking} />}
                {accounts.savings && <AccountCard account={accounts.savings} />}
              </div>

              <div className={styles.transferSection}>
                <TransferForm
                  customerId={customer?.id}
                  accounts={accounts}
                  onTransferSuccess={handleTransferSuccess}
                  onTransferError={handleTransferError}
                />
              </div>
            </>
          ) : (
            <p className={styles.error}>Unable to load your accounts. Please try again later.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
