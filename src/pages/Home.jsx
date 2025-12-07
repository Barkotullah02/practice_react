import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to React Learning Project</h1>
      <p>This is a comprehensive starter project to learn React architecture</p>
      
      <div className="features-grid">
        <div className="feature-card">
          <h2>🚀 Routing</h2>
          <p>Learn React Router with multiple pages and navigation</p>
          <Link to="/about" className="feature-link">View Example →</Link>
        </div>

        <div className="feature-card">
          <h2>📝 Forms</h2>
          <p>Controlled forms with validation and state management</p>
          <Link to="/form" className="feature-link">View Example →</Link>
        </div>

        <div className="feature-card">
          <h2>🌐 API Calls</h2>
          <p>Axios integration for HTTP requests</p>
          <Link to="/api-demo" className="feature-link">View Example →</Link>
        </div>

        <div className="feature-card">
          <h2>🔐 Authentication</h2>
          <p>Session management and protected routes</p>
          <Link to="/login" className="feature-link">View Example →</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
