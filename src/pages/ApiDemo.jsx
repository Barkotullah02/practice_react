import { useState, useEffect } from 'react';
import { getUsers, getUser, createUser } from '../services/api';
import './ApiDemo.css';

function ApiDemo() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newUser, setNewUser] = useState({ name: '', email: '', job: '' });

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getUsers();
      setUsers(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getUser(id);
      setSelectedUser(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await createUser(newUser);
      alert(`User created! ID: ${result.id}, Created at: ${result.createdAt}`);
      setNewUser({ name: '', email: '', job: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="api-container">
      <h1>API Integration with Axios</h1>

      <div className="api-grid">
        {/* GET Request - List Users */}
        <div className="api-card">
          <h2>GET Request - List Users</h2>
          <button onClick={fetchUsers} className="api-button" disabled={loading}>
            {loading ? 'Loading...' : 'Fetch Users'}
          </button>
          
          {error && <div className="error-box">{error}</div>}
          
          <div className="users-list">
            {users.map(user => (
              <div key={user.id} className="user-item" onClick={() => fetchUserById(user.id)}>
                <img src={user.avatar} alt={`${user.first_name} ${user.last_name}`} />
                <div>
                  <strong>{user.first_name} {user.last_name}</strong>
                  <p>{user.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GET Request - Single User */}
        <div className="api-card">
          <h2>GET Request - Single User</h2>
          {selectedUser ? (
            <div className="selected-user">
              <img src={selectedUser.avatar} alt={`${selectedUser.first_name} ${selectedUser.last_name}`} />
              <h3>{selectedUser.first_name} {selectedUser.last_name}</h3>
              <p>{selectedUser.email}</p>
              <button onClick={() => setSelectedUser(null)} className="api-button">
                Clear
              </button>
            </div>
          ) : (
            <p className="hint-text">Click on a user from the list to view details</p>
          )}
        </div>

        {/* POST Request - Create User */}
        <div className="api-card">
          <h2>POST Request - Create User</h2>
          <form onSubmit={handleCreateUser} className="create-form">
            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Job"
              value={newUser.job}
              onChange={(e) => setNewUser({ ...newUser, job: e.target.value })}
              required
            />
            <button type="submit" className="api-button" disabled={loading}>
              {loading ? 'Creating...' : 'Create User'}
            </button>
          </form>
        </div>

        {/* API Documentation */}
        <div className="api-card api-docs">
          <h2>How It Works</h2>
          <div className="code-section">
            <h3>Axios Service Setup</h3>
            <pre>{`// services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://reqres.in/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});`}</pre>
          </div>
          
          <ul className="features-list">
            <li><strong>GET:</strong> Fetch data from API</li>
            <li><strong>POST:</strong> Send data to API</li>
            <li><strong>Error Handling:</strong> Try-catch with user feedback</li>
            <li><strong>Loading States:</strong> Show loading indicators</li>
            <li><strong>useEffect:</strong> Fetch data on mount</li>
            <li><strong>Async/Await:</strong> Handle promises cleanly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ApiDemo;
