import {
  BrowserRouter, Routes, Route, Navigate,
} from 'react-router-dom';
import PropTypes from 'prop-types';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AccountOverviewPage from './pages/AccountOverviewPage';
import AccountDetailsPage from './pages/AccountDetailsPage';
import TransfersPage from './pages/TransfersPage';
import Layout from './components/Layout';

/**
 * Root App Component
 *
 * Sets up React Router with protected routes:
 * - "/" -> LoginPage (public)
 * - "/dashboard" -> DashboardPage (protected, requires authentication)
 *
 * Protected route logic checks localStorage for authentication.
 */

// Protected Route component
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('lendyr_current_user');

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

// Redirect if already authenticated
function PublicRoute({ children }) {
  const isAuthenticated = localStorage.getItem('lendyr_current_user');

  if (isAuthenticated) {
    return <Navigate to="/overview" replace />;
  }

  return children;
}

PublicRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={(
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          )}
        />
        <Route
          path="/dashboard"
          element={(
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          )}
        />
        {/* New routes with Layout wrapper for multi-page navigation */}
        <Route
          path="/overview"
          element={(
            <ProtectedRoute>
              <Layout>
                <AccountOverviewPage />
              </Layout>
            </ProtectedRoute>
          )}
        />
        <Route
          path="/accounts/:accountType"
          element={(
            <ProtectedRoute>
              <Layout>
                <AccountDetailsPage />
              </Layout>
            </ProtectedRoute>
          )}
        />
        <Route
          path="/transfers"
          element={(
            <ProtectedRoute>
              <Layout>
                <TransfersPage />
              </Layout>
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
