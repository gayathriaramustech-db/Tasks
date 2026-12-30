import './Loader.css';

function Loader({ message = 'Loading weather data...' }) {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="loader-spinner"></div>
      <p className="loader-message">{message}</p>
    </div>
  );
}

export default Loader;
