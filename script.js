const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = cityInput.value.trim();
  if (query) {
    console.log(`Ready to fetch weather for: ${query}`);
  }
});