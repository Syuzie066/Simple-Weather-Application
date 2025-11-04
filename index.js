const apiKey = "0867cee67c8a0f744bd93d801626c09a"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const error = document.getElementById("error");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
  else error.textContent = "Please enter a city name.";
});

async function getWeather(city) {
  error.textContent = "";
  cityName.textContent = "";
  description.textContent = "";
  temp.textContent = "";
  humidity.textContent = "";
  wind.textContent = "";

  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}&units=metric`);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    cityName.textContent = data.name + ", " + data.sys.country;
    description.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" class="weather-icon" alt="icon"> ${data.weather[0].description}`;
    temp.textContent = `Temperature: ${data.main.temp}°C`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    wind.innerHTML = `Wind: ${data.wind.speed} m/s <span class="wind-icon">💨</span>`;
  } catch (err) {
    error.textContent = err.message;
  }
}

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});
