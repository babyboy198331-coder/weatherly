// weatherly.js

// Step 2: Load secrets from .env into process.env
require("dotenv").config({ path: ".env.local" });

// Node 18+ has `fetch` built in globally, so no extra package is needed

// Step 1: Get the city name from the command line
const city = process.argv[2];

if (!city) {
  console.log("Usage: node weatherly.js <city name>");
  process.exit(1);
}

const apiKey = process.env.OPENWEATHER_API_KEY;

if (!apiKey) {
  console.log("Missing OPENWEATHER_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

// Step 3: Call the OpenWeatherMap API
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=imperial`;

  const response = await fetch(url);

  // Step 6: Handle "city not found" (404) and other API errors
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" not found. Check the spelling and try again.`);
    }
    throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
  }

  // Step 4: Parse the JSON response
  const data = await response.json();
  return data;
}

// Step 5: Pull out the fields we care about and display them
function displayWeather(data) {
  const cityName = data.name;
  const temp = Math.round(data.main.temp);
  const conditions = data.weather[0].main;
  const humidity = data.main.humidity;
  const windMph = Math.round(data.wind.speed); // already mph with units=imperial

  console.log(`🌦️ ${cityName}: ${temp}°F, ${conditions}`);
  console.log(`💧 Humidity: ${humidity}% | 💨 Wind: ${windMph} mph`);
}

// Step 6: Run it, catching any network/runtime errors
async function main() {
  try {
    const data = await getWeather(city);
    displayWeather(data);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
