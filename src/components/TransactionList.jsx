import PropTypes from 'prop-types';
import { formatCurrency } from '../utils/formatCurrency';
import styles from './TransactionList.module.css';

/**
 * TransactionList Component
 *
 * Displays a list of transactions for an account:
 * - Date, description, amount, and resulting balance for each transaction
 * - Color-coded amounts (red for debits, green for credits)
 * - Responsive table/list layout
 * - Empty state handling
 *
 * Used on AccountDetailsPage to show transaction history.
 */
function TransactionList({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyMessage}>No transactions yet</p>
        <p className={styles.emptySubtext}>Transaction history will appear here once you make transfers or purchases.</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Recent Transactions</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table} role="table" aria-label="Transaction history">
          <thead>
            <tr>
              <th className={styles.headerCell} scope="col">Date</th>
              <th className={styles.headerCell} scope="col">Description</th>
              <th className={styles.headerCell} align="right" scope="col">Amount</th>
              <th className={styles.headerCell} align="right" scope="col">Balance</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const isDebit = transaction.type === 'debit';
              const amountClass = isDebit ? styles.debit : styles.credit;

              return (
                <tr key={transaction.id} className={styles.row}>
                  <td className={styles.cell}>
                    <div className={styles.dateContainer}>
                      <span className={styles.date}>{formatDate(transaction.date)}</span>
                      <span className={styles.time}>{formatTime(transaction.date)}</span>
                    </div>
                  </td>
                  <td className={styles.cell}>
                    <span className={styles.description}>{transaction.description}</span>
                    {transaction.category && (
                      <span className={styles.category}>{transaction.category}</span>
                    )}
                  </td>
                  <td className={`${styles.cell} ${styles.amountCell}`}>
                    <span className={amountClass}>
                      {isDebit ? '−' : '+'}
                      {formatCurrency(Math.abs(transaction.amount))}
                    </span>
                  </td>
                  <td className={`${styles.cell} ${styles.balanceCell}`}>
                    <span className={styles.balance}>{formatCurrency(transaction.balance)}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

TransactionList.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      accountId: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      type: PropTypes.oneOf(['debit', 'credit']).isRequired,
      balance: PropTypes.number.isRequired,
      category: PropTypes.string,
    }),
  ),
};

TransactionList.defaultProps = {
  transactions: [],
};

export default TransactionList;
