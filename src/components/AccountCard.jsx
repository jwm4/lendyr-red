import PropTypes from 'prop-types';
import { formatCurrency } from '../utils/formatCurrency';
import styles from './AccountCard.module.css';

/**
 * AccountCard - Displays account information including type and balance
 * @param {Object} props
 * @param {Object} props.account - Account object with id, accountType, balance, accountNumber
 * @param {Function} props.onClick - Optional click handler for navigation
 */
function AccountCard({ account, onClick }) {
  const accountTypeLabel = account.accountType === 'checking' ? 'Checking Account' : 'Savings Account';

  const cardClassName = onClick ? `${styles.card} ${styles.clickable}` : styles.card;

  const handleClick = () => {
    if (onClick) {
      onClick(account);
    }
  };

  const handleKeyPress = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(account);
    }
  };

  return (
    <div
      className={cardClassName}
      onClick={handleClick}
      onKeyPress={handleKeyPress}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `View ${accountTypeLabel} details` : undefined}
    >
      <div className={styles.header}>
        <h3 className={styles.accountType}>{accountTypeLabel}</h3>
        <span className={styles.accountNumber}>
          ****
          {account.accountNumber.slice(-4)}
        </span>
      </div>
      <div className={styles.balanceSection}>
        <span className={styles.balanceLabel}>Current Balance</span>
        <span className={styles.balance}>{formatCurrency(account.balance)}</span>
      </div>
    </div>
  );
}

AccountCard.propTypes = {
  account: PropTypes.shape({
    id: PropTypes.string.isRequired,
    accountType: PropTypes.oneOf(['checking', 'savings']).isRequired,
    balance: PropTypes.number.isRequired,
    accountNumber: PropTypes.string.isRequired,
  }).isRequired,
  onClick: PropTypes.func,
};

AccountCard.defaultProps = {
  onClick: null,
};

export default AccountCard;
