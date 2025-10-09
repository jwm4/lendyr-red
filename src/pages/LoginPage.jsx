import LoginForm from '../components/LoginForm';
import styles from './LoginPage.module.css';

function LoginPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <img
            src="/logo.png"
            alt="Lendyr Red Logo"
            className={styles.logo}
          />
          <h1 className={styles.title}>Lendyr Red</h1>
          <p className={styles.subtitle}>Banking Demo Application</p>
        </div>
        <LoginForm />
        <div className={styles.disclaimer}>
          <p className={styles.disclaimerText}>
            This is a demonstration application for software development principles.
            Not for production use.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
