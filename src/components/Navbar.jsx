import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          React Practice Program
        </Link>
        
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={isActive('/')}>Home</Link>
          </li>
          <li>
            <Link to="/about" className={isActive('/about')}>About</Link>
          </li>
          <li>
            <Link to="/form" className={isActive('/form')}>Forms</Link>
          </li>
          <li>
            <Link to="/api-demo" className={isActive('/api-demo')}>API Demo</Link>
          </li>
          {user ? (
            <>
              <li>
                <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
              </li>
              <li>
                <button onClick={logout} className="logout-btn">
                  Logout ({user.username})
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className={isActive('/login')}>Login</Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
