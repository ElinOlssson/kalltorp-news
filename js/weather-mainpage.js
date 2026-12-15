// Hämtar och visar aktuellt väder samt de tre kommande timmarna
async function getWeatherMainpage() {
  try {
    const data = await getWeatherData();
    const temperatures = document.querySelectorAll(".weather-current_temperature, .weather-time_temperature");

    // Hittar index för nästkommande timme
    const nextHourIndex = data.hourly.time.findIndex((time) => {
      return time > data.current.time;
    });

    // Visar aktuell temperatur och temperaturen för kommande timmar
    temperatures.forEach((temperature, index) => {
      if (index === 0) {
        temperature.textContent = Math.round(data.current.temperature_2m) + "°";
      } else {
        temperature.textContent = Math.round(data.hourly.temperature_2m[nextHourIndex + index - 1]) + "°";
      }
    });

    const hours = document.querySelectorAll(".weather-current_hour, .weather-time_hour");

    hours.forEach((hour, index) => {
      if (index === 0) {
        hour.textContent = "Just nu";
      } else {
        hour.textContent = data.hourly.time[nextHourIndex + index - 1].slice(11, 16);
      }
    });

    const icons = document.querySelectorAll(".weather-current_icon, .weather-time_icon");

    // Visar väderikoner utifrån väderkod och om det är dag eller natt
    icons.forEach((icon, index) => {
      if (index === 0) {
        icon.src = "images/weather/" + weatherIconDayOrNight(data.current.weather_code, data.current.is_day);
      } else {
        icon.src = "images/weather/" + weatherIconDayOrNight(data.hourly.weather_code[nextHourIndex + index - 1], data.hourly.is_day[nextHourIndex + index - 1]);
      }
    });

    // Hämtar och visar den svenska beskrivningen för aktuell väderkod
    const description = document.querySelector(".weather-current_description");
    description.textContent = weatherDescriptions[data.current.weather_code];
    //Felhantering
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
// Navigerar till vädersidan när besökaren klickar på vädersektionen
weatherSite.addEventListener("click", () => {
  window.location.href = "weather.html";
});
