# DL2026_Spring_FSD_Martsinovich
1. Создать файл .env в папке с бэкендом и добавить:
OPENWEATHER_API_KEY=your_api_key_here
(ключ можно получить на https://openweathermap.org/api)

2. Запустить backend    
docker build -t weather-back .
docker run -p 8000:8000 weather-back

3. Запуск frontend
cd frontend
npm install
npm start