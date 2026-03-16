from pydantic import BaseModel

class Meme(BaseModel):
    image_url: str
    weatherCategory: str
    number_of_rating: int
    rating: float
    status: str