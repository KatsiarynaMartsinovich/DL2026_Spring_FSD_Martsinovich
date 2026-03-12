from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from weather_service import (
    get_weather_by_city,
    get_weather_by_coords,
    get_forecast_by_city
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/weather/city")
def weather_by_city(city: str):
    return get_weather_by_city(city)


@app.get("/weather/coords")
def weather_by_coords(lat: float, lon: float):
    return get_weather_by_coords(lat, lon)


@app.get("/forecast")
def forecast(city: str):
    return get_forecast_by_city(city)