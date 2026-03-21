from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from weather_service import (
    get_weather_by_city,
    get_weather_by_coords,
    get_forecast_by_city
)

from database import memes_collection
from models import Meme

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def detect_weather_category(main: str, temp: float, wind_speed: float):
    main = main.lower()

    if main == "rain":
        return "rain"
    if main == "snow":
        return "snow"
    if main == "thunderstorm":
        return "storm"

    if wind_speed > 15:
        return "wind"

    if temp > 30:
        return "hot"
    if temp < -10:
        return "cold"

    if main == "clear":
        return "clear"

    return "cloudy"


@app.get("/weather/city")
def weather_by_city(city: str):
    try:
        result = get_weather_by_city(city)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/weather/coords")
def weather_by_coords(lat: float, lon: float):
    try:
        result = get_weather_by_coords(lat, lon)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/forecast")
def forecast(city: str):
    try:
        result = get_forecast_by_city(city)
        if isinstance(result, dict) and "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/meme/first")
async def get_first_meme(main: str, temp: float, wind_speed: float):
    try:
        category = detect_weather_category(main, temp, wind_speed)

        print(f"DEBUG: detected category = {category}")

        pipeline = [
            {"$match": {"weatherCategory": category}},
            {"$sample": {"size": 1}}
        ]

        cursor = memes_collection.aggregate(pipeline)
        memes = await cursor.to_list(length=1)
        meme_doc = memes[0] if memes else None

        if not meme_doc:
            raise HTTPException(status_code=404, detail=f"Мем не найден для категории {category}")
        
        meme_data = {
            "image_url": meme_doc.get("image_url", None),
            "weatherCategory": meme_doc.get("weatherCategory", None),
            "number_of_rating": meme_doc.get("number_of_rating", 0),
            "rating": meme_doc.get("rating", 0),
            "status": meme_doc.get("status", None)
        }

        return meme_data

    except Exception as e:
        print("ERROR in /meme/first:", e)
        raise HTTPException(status_code=500, detail=str(e))