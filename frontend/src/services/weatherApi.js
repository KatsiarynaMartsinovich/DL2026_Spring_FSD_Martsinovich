const API_URL = "http://localhost:8000";

export const getWeatherByCity = async (city) => {
  try {
    const res = await fetch(`${API_URL}/weather/city?city=${city}`);
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.detail || 'Ошибка при получении погоды');
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка соединения с сервером');
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  try {
    const res = await fetch(`${API_URL}/weather/coords?lat=${lat}&lon=${lon}`);
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.detail || 'Ошибка при получении погоды');
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка соединения с сервером');
  }
};

export const getForecast = async (city) => {
  try {
    const res = await fetch(`${API_URL}/forecast?city=${city}`);
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.detail || 'Ошибка при получении прогноза');
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка соединения с сервером');
  }
};