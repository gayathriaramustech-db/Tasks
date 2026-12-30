import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ForecastCard from '../components/ForecastCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import { getCachedFiveDayForecast, getFiveDayForecast } from '../services/weatherService';
import './Forecast.css';

function Forecast({ city, onCityChange }) {
  const [forecast, setForecast] = useState(() => getCachedFiveDayForecast(city));
  const [loading, setLoading] = useState(() => !getCachedFiveDayForecast(city));
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState({ city: '', id: 0 });
  const forceRefresh = refresh.city === city && refresh.id > 0;

  useEffect(() => {
    let cancelled = false;

    async function loadForecast() {
      const cached = !forceRefresh ? getCachedFiveDayForecast(city) : null;
      if (cached) {
        setForecast(cached);
        setError('');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const data = await getFiveDayForecast(city, { forceRefresh });
        if (!cancelled) {
          setForecast(data);
        }
      } catch (err) {
        if (!cancelled) {
          setForecast(null);
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadForecast();

    return () => {
      cancelled = true;
    };
  }, [city, forceRefresh, refresh.id]);

  const handleRefresh = () => {
    setRefresh((prev) => ({ city, id: prev.id + 1 }));
  };

  const handleSearch = (newCity) => {
    if (newCity.toLowerCase() === city.toLowerCase()) {
      handleRefresh();
    } else {
      setRefresh({ city: '', id: 0 });
      onCityChange(newCity);
    }
  };

  return (
    <div className="forecast-page">
      <section className="forecast-header">
        <h1 className="forecast-heading">5-Day Weather Forecast</h1>
        <p className="forecast-subtitle">
          Showing upcoming daily weather outlook for{' '}
          <strong>
            {forecast ? `${forecast.city.name}, ${forecast.city.country}` : city}
          </strong>
          .
        </p>
        <SearchBar
          key={city}
          initialValue={city}
          onSearch={handleSearch}
          placeholder="Search another city for its 5-day forecast..."
        />
      </section>

      {loading && <Loader message={`Loading 5-day forecast for ${city}...`} />}

      {!loading && error && (
        <div className="forecast-error-box" role="alert">
          <p className="forecast-error-title">Could not load forecast data</p>
          <p className="forecast-error-message">{error}</p>
          <div className="forecast-error-actions">
            <button
              type="button"
              className="forecast-retry-btn"
              onClick={handleRefresh}
            >
              Try Again
            </button>
            <Link to="/" className="back-home-link">
              Back to Home
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && forecast && (
        <section className="forecast-grid-section">
          <div className="forecast-grid">
            {forecast.days.map((day) => (
              <ForecastCard key={day.date} day={day} />
            ))}
          </div>
          <div className="forecast-back-row">
            <Link to="/" className="back-home-link">
              &larr; Back to Current Weather
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default Forecast;
