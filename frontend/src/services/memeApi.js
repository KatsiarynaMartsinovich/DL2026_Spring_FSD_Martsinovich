const API_URL = "http://localhost:8000";

export const getFirstMeme = async (main, temp, wind_speed) => {
  try {
    const res = await fetch(
      `${API_URL}/meme/first?main=${encodeURIComponent(main)}&temp=${temp}&wind_speed=${wind_speed}`
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.detail || "Ошибка при получении мема");
    }

    return await res.json();
  } catch (error) {
    throw new Error(error.message || "Ошибка соединения с сервером");
  }
};