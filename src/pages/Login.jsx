import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Login.css';

function Login() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Demo credentials (in real app, this would be an API call)
    if (credentials.username === 'demo' && credentials.password === 'password') {
      login({
        username: credentials.username,
        email: 'demo@example.com',
        role: 'user'
      });
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try username: demo, password: password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>
        <p className="login-hint">Demo credentials: username: <strong>demo</strong>, password: <strong>password</strong></p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              placeholder="Enter username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              placeholder="Enter password"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <div className="code-explanation">
          <h3>How This Works:</h3>
          <ul>
            <li>Form state managed with <code>useState</code></li>
            <li>Authentication handled by <code>AuthContext</code></li>
            <li>Navigation with <code>useNavigate</code> hook</li>
            <li>Session persisted in localStorage</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Login;
