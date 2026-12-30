import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import Loader from '../components/Loader';
import { getCachedCurrentWeather, getCurrentWeather } from '../services/weatherService';
import './Home.css';

function Home({ city, onCityChange }) {
  const [weather, setWeather] = useState(() => getCachedCurrentWeather(city));
  const [loading, setLoading] = useState(() => !getCachedCurrentWeather(city));
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState({ city: '', id: 0 });
  const forceRefresh = refresh.city === city && refresh.id > 0;

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      const cached = !forceRefresh ? getCachedCurrentWeather(city) : null;
      if (cached) {
        setWeather(cached);
        setError('');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const data = await getCurrentWeather(city, { forceRefresh });
        if (!cancelled) {
          setWeather(data);
        }
      } catch (err) {
        if (!cancelled) {
          setWeather(null);
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWeather();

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
    <div className="home-page">
      <section className="welcome-section">
        <h1 className="welcome-heading">Welcome to WeatherNow</h1>
        <p className="welcome-subtitle">
          Check live weather conditions, temperature details, and forecasts for any city around the world.
        </p>
        <SearchBar key={city} initialValue={city} onSearch={handleSearch} />
      </section>

      <section className="weather-content">
        {loading && <Loader message={`Fetching current weather for ${city}...`} />}

        {!loading && error && (
          <div className="error-box" role="alert">
            <p className="error-title">Could not load weather data</p>
            <p className="error-message">{error}</p>
            <button
              type="button"
              className="retry-button"
              onClick={handleRefresh}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <CurrentWeather weather={weather} />
            <WeatherDetails weather={weather} />

            <div className="forecast-cta">
              <p className="forecast-cta-text">
                Want to see what the next 5 days look like in <strong>{weather.name}</strong>?
              </p>
              <Link to="/forecast" className="forecast-cta-link">
                View 5-Day Forecast
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default Home;
