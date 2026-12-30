import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          &copy; {currentYear} <strong>WeatherNow</strong>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
