import React from "react";

function WeatherCard({ weather }) {

  const iconUrl =
    `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <div className="weather">

      <div className="temperature">
        {weather.temperature}°
      </div>

      <img
        src={iconUrl}
        alt="weather"
      />

      <div className="description">
        {weather.description}
      </div>

    </div>
  );
}

export default WeatherCard;