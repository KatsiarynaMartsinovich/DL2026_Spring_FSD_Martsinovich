const API_URL = "http://localhost:8000";

export const getWeatherByCity = async (city) => {
  const res = await fetch(`${API_URL}/weather/city?city=${city}`);
  return res.json();
};

export const getWeatherByCoords = async (lat, lon) => {
  const res = await fetch(`${API_URL}/weather/coords?lat=${lat}&lon=${lon}`);
  return res.json();
};

export const getForecast = async (city) => {
  const res = await fetch(`${API_URL}/forecast?city=${city}`);
  return res.json();
};