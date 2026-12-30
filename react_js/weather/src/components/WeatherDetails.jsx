import './WeatherDetails.css';

function WeatherDetails({ weather }) {
  const { main, wind } = weather;

  const detailItems = [
    {
      label: 'Feels Like',
      value: `${Math.round(main.feels_like)}°C`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0Z" />
        </svg>
      ),
    },
    {
      label: 'Humidity',
      value: `${main.humidity}%`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      ),
    },
    {
      label: 'Wind Speed',
      value: wind?.speed != null ? `${wind.speed.toFixed(1)} m/s` : 'N/A',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
        </svg>
      ),
    },
    {
      label: 'Pressure',
      value: `${main.pressure} hPa`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 12l4-4" />
          <path d="M12 7v1" />
        </svg>
      ),
    },
    {
      label: 'Min Temp',
      value: `${Math.round(main.temp_min)}°C`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      ),
    },
    {
      label: 'Max Temp',
      value: `${Math.round(main.temp_max)}°C`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      ),
    },
  ];

  return (
    <section className="weather-details">
      <h3 className="details-heading">Weather Details</h3>
      <div className="details-grid">
        {detailItems.map((item) => (
          <div className="detail-card" key={item.label}>
            <div className="detail-icon" aria-hidden="true">
              {item.icon}
            </div>
            <div className="detail-info">
              <p className="detail-label">{item.label}</p>
              <p className="detail-value">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeatherDetails;
