import PropTypes from 'prop-types';
import styles from './ErrorMessage.module.css';

/**
 * ErrorMessage - Displays an error message to the user
 * @param {Object} props
 * @param {string} props.message - The error message to display
 * @param {Function} props.onDismiss - Optional callback when message is dismissed
 */
function ErrorMessage({ message, onDismiss }) {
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
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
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

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onDismiss: PropTypes.func,
};

ErrorMessage.defaultProps = {
  onDismiss: null,
};

export default ErrorMessage;
