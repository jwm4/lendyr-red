import { useNavigate } from 'react-router-dom';
// eslint-disable-next-line import/no-named-as-default
import AuthService from '../services/AuthService';
import styles from './Header.module.css';

function Header() {
  const navigate = useNavigate();
  const currentUser = AuthService.getCurrentUser();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <img
            src="/logo.png"
            alt="Lendyr Red"
            className={styles.logoImage}
          />
          <h1 className={styles.logoText}>Lendyr Red</h1>
        </div>
        <div className={styles.userSection}>
          {currentUser && (
            <>
              <span className={styles.greeting}>
                Hello,
                {' '}
                {currentUser.firstName}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className={styles.logoutButton}
                aria-label="Logout"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
