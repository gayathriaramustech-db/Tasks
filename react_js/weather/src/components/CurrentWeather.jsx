import { getWeatherIconUrl } from '../services/weatherService';
import './CurrentWeather.css';

function CurrentWeather({ weather }) {
  const { name, sys, main, weather: weatherList, dt } = weather;
  const condition = weatherList[0];
  const temperature = Math.round(main.temp);
  const minTemp = Math.round(main.temp_min);
  const maxTemp = Math.round(main.temp_max);

  const formattedDate = new Date(dt * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="current-weather-card">
      <div className="current-weather-top">
        <div className="location-info">
          <p className="current-label">Current Weather</p>
          <h2 className="city-name">
            {name}
            {sys?.country && (
              <>
                , <span className="country-code">{sys.country}</span>
              </>
            )}
          </h2>
          <p className="current-date">{formattedDate}</p>
        </div>

        <div className="weather-visual">
          <img
            src={getWeatherIconUrl(condition.icon)}
            alt={condition.description}
            className="weather-icon-large"
          />
          <div className="temp-block">
            <span className="temperature-value">{temperature}°C</span>
            <p className="condition-main">{condition.main}</p>
            <p className="condition-desc">{condition.description}</p>
          </div>
        </div>
      </div>

      <div className="current-weather-bottom">
        <div className="temp-range">
          <span className="range-pill">Min: {minTemp}°C</span>
          <span className="range-pill">Max: {maxTemp}°C</span>
        </div>
        <p className="feels-summary">Feels like {Math.round(main.feels_like)}°C</p>
      </div>
    </section>
  );
}

export default CurrentWeather;
