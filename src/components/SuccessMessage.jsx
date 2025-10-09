import PropTypes from 'prop-types';
import styles from './SuccessMessage.module.css';

/**
 * SuccessMessage - Displays a success message to the user
 * @param {Object} props
 * @param {string} props.message - The success message to display
 * @param {Function} props.onDismiss - Optional callback when message is dismissed
 */
function SuccessMessage({ message, onDismiss }) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.content}>
        <svg
          className={styles.icon}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <p className={styles.message}>{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          className={styles.dismissButton}
          onClick={onDismiss}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  );
}

SuccessMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onDismiss: PropTypes.func,
};

SuccessMessage.defaultProps = {
  onDismiss: null,
};

export default SuccessMessage;
