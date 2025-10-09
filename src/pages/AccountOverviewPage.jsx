import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import AccountService from '../services/AccountService';
import AccountCard from '../components/AccountCard';
import styles from './AccountOverviewPage.module.css';

/**
 * Account Overview Page
 *
 * Displays a high-level summary of all customer accounts:
 * - Welcome message with customer name
 * - Grid of account cards (checking and savings)
 * - Each card is clickable to navigate to account details
 *
 * This is the main landing page after login with navigation.
 */
function AccountOverviewPage() {
  const [accounts, setAccounts] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadAccounts = () => {
      try {
        const currentCustomer = AuthService.getCurrentUser();
        if (!currentCustomer) {
          navigate('/');
          return;
        }

        setCustomer(currentCustomer);
        const customerAccounts = AccountService.getAccounts(currentCustomer.id);

        // Convert object to array
        if (customerAccounts) {
          const accountsArray = Object.values(customerAccounts);
          setAccounts(accountsArray);
        } else {
          setAccounts([]);
        }
      } catch (error) {
        console.error('Failed to load accounts:', error);
        setAccounts([]);
      } finally {
        setLoading(false);
      }
    };

    loadAccounts();
  }, [navigate]);

  const handleAccountClick = (accountType) => {
    navigate(`/accounts/${accountType}`);
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>Loading your accounts...</div>
      </div>
    );
  }

  if (!accounts || accounts.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.empty}>
          <h2>No accounts found</h2>
          <p>Please contact customer support.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.welcome}>
          Welcome back,
          {' '}
          {customer?.firstName || 'Customer'}
          !
        </h1>
        <p className={styles.subtitle}>
          Here's an overview of your accounts
        </p>

        <div className={styles.accountGrid}>
          {accounts.map((account) => (
            <div key={account.id} className={styles.accountCardWrapper}>
              <AccountCard
                account={account}
                onClick={() => handleAccountClick(account.accountType)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AccountOverviewPage;
