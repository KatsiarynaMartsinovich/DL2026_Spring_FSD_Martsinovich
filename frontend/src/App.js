import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import DaysBar from "./components/DaysBar";
import ErrorMessage from "./components/ErrorMessage";

import {
  getWeatherByCity,
  getWeatherByCoords,
  getForecast
} from "./services/weatherApi";

import { getFirstMeme } from "./services/memeApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(-1);
  const [error, setError] = useState(null);
  const [meme, setMeme] = useState(null);

  // -------------------- ОБНОВЛЕНО --------------------
  const fetchMeme = async (weatherData) => {
    try {
      const memeData = await getFirstMeme(
        weatherData.main,
        weatherData.temperature,
        weatherData.wind_speed
      );
      setMeme(memeData);
    } catch (err) {
      console.error("Ошибка при получении мема:", err.message);
      setMeme(null);
    }
  };
  // --------------------------------------------------

  const searchCity = async (cityName) => {
    if (!cityName.trim()) {
      setError("Введите название города");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const current = await getWeatherByCity(cityName);
      const forecastData = await getForecast(cityName);

      setWeather(current);
      setForecast(forecastData);
      setCity(cityName);
      setActiveDay(-1);

      await fetchMeme(current); // <-- передаём погоду
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
      setCity("");
      setMeme(null);
    } finally {
      setLoading(false);
    }
  };

  const detectLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Геолокация не поддерживается вашим браузером");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          const data = await getWeatherByCoords(lat, lon);
          const forecastData = await getForecast(data.city);

          setWeather(data);
          setForecast(forecastData);
          setCity(data.city);
          setActiveDay(-1);

          await fetchMeme(data); // <-- передаём погоду
        } catch (err) {
          setError(err.message);
          setWeather(null);
          setForecast([]);
          setCity("");
          setMeme(null);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        let errorMessage = "Ошибка при определении местоположения";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Доступ к геолокации запрещен";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Информация о местоположении недоступна";
            break;
          case error.TIMEOUT:
            errorMessage = "Время ожидания геолокации истекло";
            break;
          default:
            errorMessage = "Неизвестная ошибка геолокации";
        }
        setError(errorMessage);
        setLoading(false);
      }
    );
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

        {forecast.length > 0 && !error && (
          <DaysBar
            forecast={forecast}
            activeDay={activeDay}
            setActiveDay={setActiveDay}
          />
        )}

        {loading && <div className="loader"></div>}

        {error && <ErrorMessage message={error} />}

        {displayedWeather && !loading && !error && (
          <>
            <WeatherCard weather={displayedWeather} />

            {meme && (
              <div className="meme">
                <img
                  src={meme.image_url}
                  alt="Мем"
                />
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default App;