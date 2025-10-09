import { NavLink } from 'react-router-dom';
import styles from './Navigation.module.css';

/**
 * Navigation Component
 *
 * Provides primary navigation menu for authenticated pages:
 * - Overview: Dashboard view of all accounts
 * - Checking: Detailed view of checking account with transactions
 * - Savings: Detailed view of savings account with transactions
 * - Transfers: Dedicated page for money transfers
 *
 * Uses React Router's NavLink component for automatic active link styling.
 * Accessible via keyboard navigation and screen readers.
 */
function Navigation() {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <ul className={styles.navList}>
        <li>
          <NavLink
            to="/overview"
            className={({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink)}
            aria-label="Navigate to Account Overview"
          >
            Overview
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/accounts/checking"
            className={({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink)}
            aria-label="Navigate to Checking Account Details"
          >
            Checking
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/accounts/savings"
            className={({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink)}
            aria-label="Navigate to Savings Account Details"
          >
            Savings
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/transfers"
            className={({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink)}
            aria-label="Navigate to Transfers Page"
          >
            Transfers
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
