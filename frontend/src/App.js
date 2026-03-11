import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getWeatherByCity, getWeatherByCoords } from "./services/api";

function App() {

  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);

  const searchCity = async (cityName) => {
    setLoading(true);
    setWeather(null);

    const data = await getWeatherByCity(cityName);
    setWeather(data);
    setCity(cityName);

    setLoading(false);
  };

  const detectLocation = () => {
    setLoading(true);
    setWeather(null);
    
    navigator.geolocation.getCurrentPosition(async (position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const data = await getWeatherByCoords(lat, lon);

      setWeather(data);

      if (data.city) {
        setCity(data.city);
      }

      setLoading(false);
    });
  };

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

        {loading && <div className="loader"></div>}
          
        {weather && !loading && <WeatherCard weather={weather} />}

      </div>

    </div>
  );
}

export default App;