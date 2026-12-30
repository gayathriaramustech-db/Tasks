import { Link } from 'react-router-dom';
import './About.css';

function About() {
  const technologies = [
    { name: 'React.js', role: 'Component-based UI with hooks (useState, useEffect)' },
    { name: 'Vite', role: 'Fast development server and production bundler' },
    { name: 'JavaScript (ES6)', role: 'Modern syntax with async/await and Fetch API' },
    { name: 'React Router DOM', role: 'Client-side routing between Home, Forecast, and About' },
    { name: 'HTML5', role: 'Semantic structure and accessible markup' },
    { name: 'CSS3', role: 'Responsive layouts, gradients, and separate component styles' },
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <h1 className="about-heading">About WeatherNow</h1>
        <p className="about-description">
          WeatherNow is a clean, responsive weather dashboard built with React and Vite. Search any
          city worldwide to view live temperature readings, humidity, wind speed, atmospheric
          pressure, and an accurate 5-day forecast in Celsius.
        </p>
      </section>

      <div className="about-grid">
        <section className="about-card">
          <h2 className="about-card-title">Technologies Used</h2>
          <ul className="tech-list">
            {technologies.map((tech) => (
              <li key={tech.name} className="tech-item">
                <span className="tech-name">{tech.name}</span>
                <span className="tech-role">{tech.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-card">
          <h2 className="about-card-title">Weather Data API</h2>
          <p className="about-text">
            All weather information and forecasts are fetched live from the free{' '}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="api-doc-link"
            >
              Open-Meteo API
            </a>{' '}
            using metric units (Celsius), with no API key required.
          </p>
          <div className="endpoint-list">
            <div className="endpoint-item">
              <span className="endpoint-label">City Search (Geocoding)</span>
              <code className="endpoint-code">geocoding-api.open-meteo.com/v1/search</code>
            </div>
            <div className="endpoint-item">
              <span className="endpoint-label">Current Weather &amp; 5-Day Forecast</span>
              <code className="endpoint-code">api.open-meteo.com/v1/forecast</code>
            </div>
          </div>
          <p className="about-text note">
            City names are resolved to coordinates first, then live weather and daily forecasts are
            loaded in Celsius.
          </p>
        </section>
      </div>

      <div className="about-action">
        <Link to="/" className="about-home-btn">
          Go to Weather Dashboard
        </Link>
      </div>
    </div>
  );
}

export default About;
