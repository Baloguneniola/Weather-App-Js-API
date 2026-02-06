const apiKey = "efa53431f57a642985bc88b4a9a4c9a9";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";

const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const weatherIcon = document.getElementById("weatherIcon");
const error = document.getElementById("error");
const daysForecast = document.getElementById("daysForecast");
const forecastGraph = document.getElementById("forecastGraph");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const city = cityInput.value.trim();

  if (city === "") {
    error.textContent = "Please enter a city name";
    error.classList.add("active");
    return;
  }

  error.textContent = "";
  error.classList.remove("active");

  getWeather(city);
});

function getWeather(city) {
  const currentUrl = `${baseUrl}?q=${city}&appid=${apiKey}&units=metric`;
  const forecastApiUrl = `${forecastUrl}?q=${city}&appid=${apiKey}&units=metric`;

  fetch(currentUrl)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => displayWeather(data))
    .catch(err => {
      error.textContent = err.message;
      error.classList.add("active");
    });

  fetch(forecastApiUrl)
    .then(response => response.json())
    .then(data => {
      displayForecast(data);
      drawGraph(data);
    });
}

function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `${Math.round(data.main.temp)} °C`;
  humidity.textContent = `${data.main.humidity} %`;
  windSpeed.textContent = `${data.wind.speed} m/s`;

  const condition = data.weather[0].main.toLowerCase();

  if (condition.includes("cloud")) {
    weatherIcon.className = "fas fa-cloud";
  } else if (condition.includes("rain")) {
    weatherIcon.className = "fas fa-cloud-rain";
  } else if (condition.includes("clear")) {
    weatherIcon.className = "fas fa-sun";
  } else {
    weatherIcon.className = "fas fa-cloud-sun";
  }

  document.getElementById("weatherData").classList.add("active");
}

function displayForecast(data) {
  daysForecast.innerHTML = "";

  const daily = data.list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  daily.slice(0, 5).forEach(day => {
    const date = new Date(day.dt_txt);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
    const temp = Math.round(day.main.temp);

    daysForecast.innerHTML += `
      <div class="day">
        <p>${dayName}</p>
        <p>${temp}°C</p>
      </div>
    `;
  });
}

