// 1. Sample Weather Data (All temperatures stored in Celsius)
const sampleWeather = {
  city: "Tirupati, IN",
  current: {
    tempC: 32,
    feelsLikeC: 34,
    condition: "sunny",
    description: "Sunny & Clear",
    humidity: 48,
    windKmh: 14
  },
  daily: [
    { date: "2026-12-25", condition: "sunny", highC: 33, lowC: 22 },
    { date: "2026-12-26", condition: "sunny", highC: 32, lowC: 21 },
    { date: "2026-12-27", condition: "cloudy", highC: 30, lowC: 21 },
    { date: "2026-12-28", condition: "rain", highC: 27, lowC: 20 },
    { date: "2026-12-29", condition: "cloudy", highC: 29, lowC: 20 },
    { date: "2026-12-30", condition: "sunny", highC: 31, lowC: 21 },
    { date: "2026-12-31", condition: "sunny", highC: 32, lowC: 22 }
  ]
};

// State variable for temperature unit ('C' or 'F')
let currentUnit = "C";

// 2. Helper Functions
function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function formatTemp(tempC) {
  const value = currentUnit === "F" ? toFahrenheit(tempC) : tempC;
  return `${Math.round(value)}°${currentUnit}`;
}

function getWeatherEmoji(condition) {
  const key = condition.toLowerCase();
  if (key.includes("sun") || key.includes("clear")) return "☀️";
  if (key.includes("cloud")) return "⛅";
  if (key.includes("rain") || key.includes("drizzle")) return "🌧️";
  if (key.includes("storm") || key.includes("thunder")) return "⛈️";
  return "🌤️";
}

function formatDayName(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", { weekday: "short" });
}

// Stretch Goal: Update page background class based on condition
function applyConditionBackground(condition) {
  document.body.classList.remove("weather-sunny", "weather-cloudy", "weather-rain");
  const key = condition.toLowerCase();
  if (key.includes("rain")) {
    document.body.classList.add("weather-rain");
  } else if (key.includes("cloud")) {
    document.body.classList.add("weather-cloudy");
  } else {
    document.body.classList.add("weather-sunny");
  }
}

// 3. Render Functions
function renderCurrent(data) {
  const currentContainer = document.getElementById("current-weather");
  const { city, current } = data;
  const emoji = getWeatherEmoji(current.condition);

  currentContainer.innerHTML = `
    <div class="current-top">
      <div>
        <h2 class="city-name">${city}</h2>
        <p class="weather-desc">${emoji} ${current.description}</p>
      </div>
      <div class="current-temp">${formatTemp(current.tempC)}</div>
    </div>
    <div class="current-metrics">
      <div class="metric-item">
        <span class="metric-label">Feels Like</span>
        <span class="metric-value">${formatTemp(current.feelsLikeC)}</span>
      </div>
      <div class="metric-item">
        <span class="metric-label">Humidity</span>
        <span class="metric-value">${current.humidity}%</span>
      </div>
      <div class="metric-item">
        <span class="metric-label">Wind</span>
        <span class="metric-value">${current.windKmh} km/h</span>
      </div>
    </div>
  `;

  applyConditionBackground(current.condition);
}

function renderForecast(days) {
  const forecastGrid = document.getElementById("forecast-grid");

  forecastGrid.innerHTML = days
    .map((day) => {
      const dayLabel = formatDayName(day.date);
      const emoji = getWeatherEmoji(day.condition);
      return `
        <article class="forecast-card">
          <h3 class="forecast-day">${dayLabel}</h3>
          <div class="forecast-icon" aria-hidden="true">${emoji}</div>
          <p class="forecast-condition">${day.condition}</p>
          <div class="forecast-temps">
            <span class="temp-high">${formatTemp(day.highC)}</span>
            <span class="temp-low">${formatTemp(day.lowC)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDashboard() {
  renderCurrent(sampleWeather);
  renderForecast(sampleWeather.daily);
}

// 4. Event Listeners
const unitToggleBtn = document.getElementById("unit-toggle");
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusMessage = document.getElementById("status-message");

unitToggleBtn.addEventListener("click", () => {
  currentUnit = currentUnit === "C" ? "F" : "C";
  unitToggleBtn.textContent = currentUnit === "C" ? "Switch to °F" : "Switch to °C";
  renderDashboard();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = cityInput.value.trim();

  if (!query) {
    statusMessage.textContent = "Please enter a city name before searching.";
    statusMessage.className = "status-message error";
    return;
  }

  sampleWeather.city = query;
  statusMessage.textContent = `Showing sample weather for "${query}"`;
  statusMessage.className = "status-message info";
  cityInput.value = "";
  renderDashboard();
});

// Initial Render on Page Load
unitToggleBtn.textContent = "Switch to °F";
renderDashboard();