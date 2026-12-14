async function getWeatherMainpage() {
  try {
    const data = await getWeatherData();

    const temperatures = document.querySelectorAll(".weather-current_temperature, .weather-time_temperature");

    const startIndex = data.hourly.time.findIndex((time) => {
      return time > data.current.time;
    });

    temperatures.forEach((temperature, index) => {
      if (index === 0) {
        temperature.textContent = Math.round(data.current.temperature_2m) + "°";
      } else {
        temperature.textContent = Math.round(data.hourly.temperature_2m[startIndex + index - 1]) + "°";
      }
    });

    const hours = document.querySelectorAll(".weather-current_hour, .weather-time_hour");

    hours.forEach((hour, index) => {
      if (index === 0) {
        hour.textContent = "Just nu";
      } else {
        hour.textContent = data.hourly.time[startIndex + index - 1].slice(11, 16);
      }
    });
    console.log(temperatures.length);
    console.log(hours.length);

    const icons = document.querySelectorAll(".weather-current_icon, .weather-time_icon");

    icons.forEach((icon, index) => {
      if (index === 0) {
        icon.src = "images/weather/" + weatherIconDayOrNight(data.current.weather_code, data.current.is_day);
      } else {
        icon.src = "images/weather/" + weatherIconDayOrNight(data.hourly.weather_code[startIndex + index - 1], data.hourly.is_day[startIndex + index - 1]);
      }
    });

    const description = document.querySelector(".weather-current_description");
    description.textContent = weatherDescriptions[data.current.weather_code];
  } catch (error) {
    console.error(error);

    const weatherContainer = document.querySelector(".main-right-weather");

    weatherContainer.innerHTML = `
      <p class="weather-error">
        Det gick inte att hämta väderinformationen.
        Försök igen senare.
      </p>
    `;
  }
}

getWeatherMainpage();

const weatherSite = document.querySelector(".main-right-weather");

weatherSite.addEventListener("click", () => {
  window.location.href = "weather.html";
});
