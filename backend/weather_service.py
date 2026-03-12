import requests
from config import OPENWEATHER_API_KEY

BASE_URL = "https://api.openweathermap.org/data/2.5/weather"
FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast"


def get_weather_by_city(city: str):
    try:
        params = {
            "q": city,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric",
            "lang": "ru"
        }

        response = requests.get(BASE_URL, params=params, timeout=10)
        data = response.json()

        if response.status_code != 200:
            error_message = data.get("message", "Город не найден")
            return {"error": f"Ошибка API: {error_message}"}

        return format_weather(data)
    except requests.exceptions.Timeout:
        return {"error": "Превышено время ожидания ответа от сервиса погоды"}
    except requests.exceptions.ConnectionError:
        return {"error": "Ошибка подключения к сервису погоды"}
    except Exception as e:
        return {"error": f"Неизвестная ошибка: {str(e)}"}


def get_weather_by_coords(lat: float, lon: float):
    try:
        params = {
            "lat": lat,
            "lon": lon,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric",
            "lang": "ru"
        }

        response = requests.get(BASE_URL, params=params, timeout=10)
        data = response.json()

        if response.status_code != 200:
            error_message = data.get("message", "Координаты не найдены")
            return {"error": f"Ошибка API: {error_message}"}

        return format_weather(data)
    except requests.exceptions.Timeout:
        return {"error": "Превышено время ожидания ответа от сервиса погоды"}
    except requests.exceptions.ConnectionError:
        return {"error": "Ошибка подключения к сервису погоды"}
    except Exception as e:
        return {"error": f"Неизвестная ошибка: {str(e)}"}


def get_forecast_by_city(city: str):
    try:
        params = {
            "q": city,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric",
            "lang": "ru"
        }

        response = requests.get(FORECAST_URL, params=params, timeout=10)
        data = response.json()

        if response.status_code != 200:
            error_message = data.get("message", "Город не найден")
            return {"error": f"Ошибка API: {error_message}"}

        days = {}
        for item in data["list"]:
            date = item["dt_txt"].split(" ")[0]
            if date not in days:
                days[date] = format_weather(item)
            if len(days) == 7:
                break

        return list(days.values())
    except requests.exceptions.Timeout:
        return {"error": "Превышено время ожидания ответа от сервиса погоды"}
    except requests.exceptions.ConnectionError:
        return {"error": "Ошибка подключения к сервису погоды"}
    except Exception as e:
        return {"error": f"Неизвестная ошибка: {str(e)}"}


def format_weather(data):
    main = data["main"] if "main" in data else data

    return {
        "temperature": round(main["temp"]),
        "feels_like": round(main["feels_like"]),
        "humidity": main["humidity"],
        "pressure": main["pressure"],
        "wind_speed": round(data["wind"]["speed"]),
        "description": data["weather"][0]["description"],
        "icon": data["weather"][0]["icon"],
        "city": data.get("name", "")
    }