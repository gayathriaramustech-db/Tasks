import { getWeatherIconUrl } from '../services/weatherService';
import './ForecastCard.css';

function ForecastCard({ day }) {
  const dateObj = new Date(`${day.date}T12:00:00`);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  });

  return (
    <article className="forecast-card">
      <div className="forecast-date-group">
        <p className="forecast-day">{dayName}</p>
        <p className="forecast-date">{formattedDate}</p>
      </div>

      <img
        src={getWeatherIconUrl(day.icon)}
        alt={day.description}
        className="forecast-icon"
      />

      <p className="forecast-condition">{day.condition}</p>

      <div className="forecast-temps">
        <span className="temp-max">{day.maxTemp}°C</span>
        <span className="temp-divider">/</span>
        <span className="temp-min">{day.minTemp}°C</span>
      </div>
    </article>
  );
}

export default ForecastCard;
