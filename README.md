# Weatherly

A Node.js app that fetches and displays current weather for any city using the OpenWeatherMap API.

## Project layout

```
weatherly/
├── README.md
└── backend/
    ├── weatherly.js      # main script
    ├── package.json
    ├── package-lock.json
    ├── node_modules/
    ├── .env.example      # copy to .env and add your key
    └── .gitignore
```

Keeping a `backend/` folder is a common pattern as projects grow — it separates server-side code from anything else you might add later (a frontend, docs, scripts, etc).

## Example

```
$ node weatherly.js London
🌦️ London: 59°F, Light Rain
💧 Humidity: 78% | 💨 Wind: 8 mph
```

## Setup

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Move into the backend folder:
   ```
   cd backend
   ```
3. Copy `.env.example` to `.env` and add your key:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```
4. Install dependencies:
   ```
   npm install
   ```
5. Run the app:
   ```
   node weatherly.js <city name>
   ```

## What it does

1. Takes a city name as input.
2. Calls the OpenWeatherMap API.
3. Parses the JSON response.
4. Displays temperature, conditions, humidity, and wind speed.

## What it practices

- `node-fetch` for HTTP requests
- async/await for handling asynchronous calls
- JSON parsing
- Environment variables via `.env`
- Error handling (e.g. city not found)

## Status

Working app — units set to imperial (°F, mph).
