import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import DaysBar from "./components/DaysBar";

import {
  getWeatherByCity,
  getWeatherByCoords,
  getForecast
} from "./services/api";

function App() {

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(-1);

  const searchCity = async (cityName) => {

    setLoading(true);

    const current = await getWeatherByCity(cityName);
    const forecastData = await getForecast(cityName);

    setWeather(current);
    setForecast(forecastData);
    setCity(cityName);
    setActiveDay(-1);

    setLoading(false);
  };

  const detectLocation = () => {

    setLoading(true);

    navigator.geolocation.getCurrentPosition(async (position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const data = await getWeatherByCoords(lat, lon);

      const forecastData = await getForecast(data.city);

      setWeather(data);
      setForecast(forecastData);
      setCity(data.city);
      setActiveDay(-1);

      setLoading(false);
    });
  };

  const displayedWeather =
    activeDay === -1 ? weather : forecast[activeDay];

  return (
    <div className="app">

      <div className="card">

        <h1>ПОГОДА С НАСТРОЕНИЕМ</h1>

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={searchCity}
          onDetect={detectLocation}
        />

        {forecast.length > 0 && (
          <DaysBar
            forecast={forecast}
            activeDay={activeDay}
            setActiveDay={setActiveDay}
          />
        )}

        {loading && <div className="loader"></div>}

        {displayedWeather && !loading && (
          <WeatherCard weather={displayedWeather} />
        )}

      </div>

    </div>
  );
}

export default App;