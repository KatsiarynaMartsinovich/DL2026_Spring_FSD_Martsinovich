import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getWeatherByCity, getWeatherByCoords } from "./services/api";

function App() {
  const [weather, setWeather] = useState(null);

  const searchCity = async (city) => {
    const data = await getWeatherByCity(city);
    setWeather(data);
  };

  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const data = await getWeatherByCoords(lat, lon);
      setWeather(data);
    });
  };

  return (
    <div className="app">

      <div className="card">

        <h1>ПОГОДА С НАСТРОЕНИЕМ</h1>

        <SearchBar
          onSearch={searchCity}
          onDetect={detectLocation}
        />

        {weather && <WeatherCard weather={weather} />}

      </div>

    </div>
  );
}

export default App;