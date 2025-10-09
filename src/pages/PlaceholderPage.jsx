import PropTypes from 'prop-types';
import styles from './PlaceholderPage.module.css';

/**
 * Placeholder Page Component
 *
 * Temporary page used during foundational phase to verify routing works.
 * Will be replaced with actual page implementations in user story phases.
 */
function PlaceholderPage({ pageName }) {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>{pageName}</h1>
        <p className={styles.description}>
          This page is currently under construction and will be implemented in the next phase.
        </p>
      </div>
    </div>
  );
}

PlaceholderPage.propTypes = {
  pageName: PropTypes.string.isRequired,
};

export default PlaceholderPage;
