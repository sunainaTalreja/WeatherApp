import React, { useState } from 'react';
import './Weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const apiKey = '87e9d45e8d28521eaca48cd0e20bb3e8';

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeatherData(data);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case 'Clouds':
        return '☁️';
      case 'Clear':
        return '☀️';
      case 'Rain':
        return '🌧️';
      case 'Snow':
        return '❄️';
      case 'Drizzle':
        return '🌦️';
      case 'Thunderstorm':
        return '⛈️';
      default:
        return '🌡️';
    }
  };

  return (
    <div className="weather-card">
      <h2>🌦 Weather App</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}

      {weatherData && !loading && (
        <div className="weather-grid">
          <div className="weather-box big">
            <h3>{weatherData.name}, {weatherData.sys.country}</h3>
            <div className="main-icon">{getWeatherIcon(weatherData.weather[0].main)}</div>
            <p className="condition">{weatherData.weather[0].description}</p>
          </div>
          <div className="weather-box">
            <h4>🌡 Temperature</h4>
            <p>{weatherData.main.temp} °C</p>
          </div>
          <div className="weather-box">
            <h4>💨 Wind</h4>
            <p>{weatherData.wind.speed} m/s</p>
          </div>
          <div className="weather-box">
            <h4>💧 Humidity</h4>
            <p>{weatherData.main.humidity} %</p>
          </div>
          <div className="weather-box">
            <h4>🌅 Sunrise</h4>
            <p>{new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString()}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
