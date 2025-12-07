import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <p className="welcome-text">Welcome back, {user?.username}!</p>

      <div className="dashboard-grid">
        <div className="info-card">
          <h2>User Information</h2>
          <div className="info-row">
            <span className="info-label">Username:</span>
            <span className="info-value">{user?.username}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email:</span>
            <span className="info-value">{user?.email}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Role:</span>
            <span className="info-value">{user?.role}</span>
          </div>
        </div>

        <div className="info-card">
          <h2>Session Control</h2>
          <p>This is a protected route. You can only access this page when logged in.</p>
          <button onClick={logout} className="logout-button">
            Logout
          </button>
        </div>

        <div className="info-card code-explanation">
          <h2>Implementation Details</h2>
          <ul>
            <li><strong>ProtectedRoute:</strong> Wrapper component that checks authentication</li>
            <li><strong>AuthContext:</strong> Global state for user session</li>
            <li><strong>localStorage:</strong> Session persistence across page refreshes</li>
            <li><strong>useContext:</strong> Access auth state and methods</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
