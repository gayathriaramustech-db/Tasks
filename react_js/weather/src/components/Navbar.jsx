import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
          <span className="navbar-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="10" r="3.5" fill="#fbbf24" stroke="#f59e0b" />
              <path
                d="M7.5 19h9.5a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8 11.2a3.8 3.8 0 0 0-.5 7.8Z"
                fill="#ffffff"
                stroke="#0284c7"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="navbar-title">WeatherNow</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className={menuOpen ? 'bar bar-top open' : 'bar'}></span>
          <span className={menuOpen ? 'bar bar-mid open' : 'bar'}></span>
          <span className={menuOpen ? 'bar bar-bot open' : 'bar'}></span>
        </button>

        <nav className={menuOpen ? 'navbar-links open' : 'navbar-links'}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={handleLinkClick}
          >
            Home
          </NavLink>
          <NavLink
            to="/forecast"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={handleLinkClick}
          >
            Forecast
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={handleLinkClick}
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
