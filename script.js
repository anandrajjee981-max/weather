const apiKey = "bcf212a5a67ef0c626e4a8da415d0ccd";
      

const input = document.querySelector("input");
const button = document.querySelector("button");

const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const conditionEl = document.querySelector(".condition");
const humidityEl = document.querySelector(".humidity");
const windEl = document.querySelector(".wind");

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    if (data.cod === "404") {
      alert("City not found ❌");
      return;
    }

    // UI update
    cityEl.textContent = data.name;
    tempEl.textContent = data.main.temp + "°C";
    conditionEl.textContent = data.weather[0].main;
    humidityEl.textContent = data.main.humidity;
    windEl.textContent = data.wind.speed;

  } catch (err) {
    console.log("Error:", err);
  }
}

// button click
button.addEventListener("click", () => {
  const city = input.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

// enter press support
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});