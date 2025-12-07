import './About.css';

function About() {
  return (
    <div className="about-container">
      <h1>About This Project</h1>
      
      <section className="about-section">
        <h2>Project Structure</h2>
        <pre className="code-block">
{`src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── services/      # API services (Axios)
├── context/       # React Context (Session)
├── utils/         # Helper functions
└── App.jsx        # Main app with routing`}
        </pre>
      </section>

      <section className="about-section">
        <h2>Key Concepts Covered</h2>
        <ul className="concepts-list">
          <li><strong>React Router:</strong> Client-side routing with multiple pages</li>
          <li><strong>State Management:</strong> useState and useContext hooks</li>
          <li><strong>Forms:</strong> Controlled components with validation</li>
          <li><strong>API Integration:</strong> Axios for HTTP requests</li>
          <li><strong>Authentication:</strong> Session control with Context API</li>
          <li><strong>Protected Routes:</strong> Route guards based on auth state</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Technologies Used</h2>
        <div className="tech-stack">
          <span className="tech-badge">React 18</span>
          <span className="tech-badge">Vite</span>
          <span className="tech-badge">React Router</span>
          <span className="tech-badge">Axios</span>
          <span className="tech-badge">Context API</span>
        </div>
      </section>
    </div>
  );
}

export default About;
