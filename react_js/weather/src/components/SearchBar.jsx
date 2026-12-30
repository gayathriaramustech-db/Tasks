import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, initialValue = '', placeholder = 'Search city name (e.g., London, Tokyo, Mumbai)...' }) {
  const [cityInput, setCityInput] = useState(initialValue);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = cityInput.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name.');
      return;
    }
    setValidationError('');
    onSearch(trimmed);
  };

  const handleChange = (event) => {
    setCityInput(event.target.value);
    if (validationError) {
      setValidationError('');
    }
  };

  return (
    <div className="search-bar-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <div className="search-input-wrapper">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            className="search-input"
            value={cityInput}
            onChange={handleChange}
            placeholder={placeholder}
            aria-label="City name"
          />
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {validationError && <p className="search-error">{validationError}</p>}
    </div>
  );
}

export default SearchBar;
