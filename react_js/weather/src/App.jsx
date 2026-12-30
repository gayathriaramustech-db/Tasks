import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Forecast from './pages/Forecast';
import About from './pages/About';
import './App.css';

function App() {
  const [city, setCity] = useState('Hyderabad');

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home city={city} onCityChange={setCity} />} />
          <Route path="/forecast" element={<Forecast city={city} onCityChange={setCity} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
