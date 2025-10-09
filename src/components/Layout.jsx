import PropTypes from 'prop-types';
import Header from './Header';
import Navigation from './Navigation';
import styles from './Layout.module.css';

/**
 * Layout Component
 *
 * Provides consistent layout structure for all authenticated pages:
 * - Header (with logo and logout)
 * - Navigation (primary navigation menu)
 * - Main content area
 *
 * This component wraps all protected routes to ensure consistent
 * navigation and branding across the application.
 */
function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <Header />
      <Navigation />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
