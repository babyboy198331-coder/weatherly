const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop the page from reloading on submit

  const city = cityInput.value.trim();
  if (!city) return;

  result.innerHTML = "Loading...";

  try {
    const response = await fetch(`/weather?city=${encodeURIComponent(city)}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    result.innerHTML = `
      <div class="temp">${data.temperature}°F</div>
      <div class="conditions">${data.city} — ${data.conditions}</div>
      <div class="details">💧 Humidity: ${data.humidity}% | 💨 Wind: ${data.windMph} mph</div>
    `;
  } catch (err) {
    result.innerHTML = `<div class="error">${err.message}</div>`;
  }
});
