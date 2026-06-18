// server.js
// Turns the Weatherly logic into a web server with an HTTP endpoint.

require("dotenv").config({ path: ".env.local" });
const express = require("express");
const path = require("path");
// Node 18+ has `fetch` built in globally, so no extra package is needed

const app = express();
const PORT = process.env.PORT || 3000;
const apiKey = process.env.OPENWEATHER_API_KEY;

// Serve everything in public/ (index.html, style.css, app.js) as static files
app.use(express.static(path.join(__dirname, "public")));

// Same weather-fetching logic as weatherly.js, reused here
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=imperial`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" not found.`);
    }
    throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Route: GET /weather?city=London
app.get("/weather", async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({ error: "Please provide a city, e.g. /weather?city=London" });
  }

  try {
    const data = await getWeather(city);
    res.json({
      city: data.name,
      temperature: Math.round(data.main.temp),
      conditions: data.weather[0].main,
      humidity: data.main.humidity,
      windMph: Math.round(data.wind.speed),
    });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Weatherly server listening on http://localhost:${PORT}`);
});
