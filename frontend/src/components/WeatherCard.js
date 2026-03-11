import React from "react";
import { WiHumidity, WiStrongWind } from "react-icons/wi";
import { FaTemperatureLow } from "react-icons/fa";
import { FaGaugeHigh } from "react-icons/fa6";

function WeatherCard({ weather }) {

  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  const formatTemp = (temp) => {
    return temp >= 0 ? `+${temp}` : temp;
  };

  return (
    <div className="weather">
      <div>
        <div className="weather-main">
          <div className="temperature">
            {formatTemp(weather.temperature)}°
          </div>
          <img
            src={iconUrl}
            alt="weather"
          />
          <div className="description">
            {weather.description}
          </div>
        </div>

        <div className="feels">
          Ощущается как {formatTemp(weather.feels_like)}°
        </div>        
      </div>

      <div className="weather-details">
        <div className="weather-item">
          <WiHumidity size={28} />
          {weather.humidity}%
        </div>
        <div className="weather-item">
          <FaGaugeHigh size={18} />
          {weather.pressure} hPa
        </div>
        <div className="weather-item">
          <WiStrongWind size={28} />
          {weather.wind_speed} м/с
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;