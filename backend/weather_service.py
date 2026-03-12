import requests
from config import OPENWEATHER_API_KEY

BASE_URL = "https://api.openweathermap.org/data/2.5/weather"
FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast"


def get_weather_by_city(city: str):

    params = {
        "q": city,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric",
        "lang": "ru"
    }

    response = requests.get(BASE_URL, params=params)
    data = response.json()

    return format_weather(data)


def get_weather_by_coords(lat: float, lon: float):

    params = {
        "lat": lat,
        "lon": lon,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric",
        "lang": "ru"
    }

    response = requests.get(BASE_URL, params=params)
    data = response.json()

    return format_weather(data)


def get_forecast_by_city(city: str):

    params = {
        "q": city,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric",
        "lang": "ru"
    }

    response = requests.get(FORECAST_URL, params=params)
    data = response.json()

    days = {}

    for item in data["list"]:
        date = item["dt_txt"].split(" ")[0]

        if date not in days:
            days[date] = format_weather(item)

        if len(days) == 7:
            break

    return list(days.values())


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