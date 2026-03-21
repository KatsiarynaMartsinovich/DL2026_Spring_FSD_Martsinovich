import os
from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URL = os.getenv("MONGO_URL", "mongodb://mongodb:27017/weather_with_mood")
client = AsyncIOMotorClient(MONGO_URL)

db = client.get_default_database() 
memes_collection = db["memes"]