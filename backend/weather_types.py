from enum import Enum

class WeatherType(str, Enum):
    hot = "hot" 
    cold = "cold"
    rain = "rain"
    snow = "snow"
    cloudy = "cloudy"
    wind = "wind"
    clear = "clear"
    storm = "storm"