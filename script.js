const apiKey = "cd2124b6ee28f4a57c78319e100b12ad";

const button = document.getElementById("getWeatherBtn");
const getLocationBtn = document.getElementById("getLocationBtn"); // ✅ Make sure this exists in your HTML
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");
const loading = document.getElementById("loading");

// Set seasonal background
function setSeasonalBackground() {
  const month = new Date().getMonth();
  let imageUrl = "images/default.jpg";

  if (month === 11 || month === 0 || month === 1) {
    imageUrl = "images/winter.jpg";
  } else if (month >= 2 && month <= 4) {
    imageUrl = "images/spring.jpg";
  } else if (month >= 5 && month <= 7) {
    imageUrl = "images/summer.jpg";
  } else if (month >= 8 && month <= 10) {
    imageUrl = "images/autumn.jpg";
  }

  document.body.style.backgroundImage = `url('${imageUrl}')`;
}

setSeasonalBackground();

// City name weather fetch
button.addEventListener("click", async function () {
  const city = cityInput.value.trim();
  if (!city) return alert("Please enter a city!");

  weatherResult.innerHTML = "";
  weatherResult.style.display = "none";
  loading.style.display = "block";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    loading.style.display = "none";

    if (data.cod !== 200) {
      weatherResult.innerHTML = `<p class="error">❌ City not found. Try another one.</p>`;
      weatherResult.style.display = "block";
      return;
    }

    cityName.textContent = data.name;
    temperature.textContent = `🌡️ ${data.main.temp}°C`;
    condition.textContent = `☁️ ${data.weather[0].description}`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherResult.style.display = "block";
  } catch (error) {
    console.error(error);
    loading.style.display = "none";
    weatherResult.innerHTML = `<p class="error">❌ Could not fetch weather. Try again.</p>`;
    weatherResult.style.display = "block";
  }
});

// Geolocation weather fetch
getLocationBtn.addEventListener("click", () => {
  weatherResult.innerHTML = "";
  weatherResult.style.display = "none";
  loading.style.display = "block";

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        loading.style.display = "none";

        if (data.cod !== 200) {
          weatherResult.innerHTML = `<p class="error">❌ Location not found.</p>`;
          weatherResult.style.display = "block";
          return;
        }

        cityName.textContent = data.name;
        temperature.textContent = `🌡️ ${data.main.temp}°C`;
        condition.textContent = `☁️ ${data.weather[0].description}`;
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherResult.style.display = "block";
      } catch (error) {
        console.error(error);
        loading.style.display = "none";
        weatherResult.innerHTML = `<p class="error">❌ Could not fetch weather. Try again.</p>`;
        weatherResult.style.display = "block";
      }
    },
    (error) => {
      loading.style.display = "none";
      alert("Geolocation error: " + error.message);
    }
  );
});