function weatherPage() {
  /*current section*/
  const currentNow = document.querySelector(".weatherpage-current_now");
  const currentTemperature = document.querySelector(".weatherpage-current_temperature");
  const currentIcon = document.querySelector(".weatherpage-current_icon");
  const currentDescription = document.querySelector(".weatherpage-current_description");
  const currentPrecipitation = document.querySelector(".weatherpage-current_precipitation");
  const currentWind = document.querySelector(".weatherpage-current_wind_speed");

  /*rest of the days weatherdata*/
  const weatherContainer = document.querySelector(".weatherpage-forecast");
  const weatherTemplate = document.querySelector(".weatherpage-template");
  const weatherDate = document.querySelector(".weatherpage-date");

  /*next/previousday weatherdata*/
  const next = document.querySelectorAll(".weatherpage-next");
  const current = document.querySelector(".weatherpage-current");
  const previous = document.querySelectorAll(".weatherpage-previous");

  /*let todaysWeatherHTML = "";
todaysWeatherHTML = weatherContainer.innerHTML;*/

  previous.forEach((button) => {
    button.addEventListener("click", () => {
      if (selectedDay > 0) {
        selectedDay--;
        renderWeather();
      }
    });
  });

  next.forEach((button) => {
    button.addEventListener("click", () => {
      if (selectedDay < 6) {
        selectedDay++;
        renderWeather();
      }
    });
  });

  /*Writing today and tomorrow else only date*/
  let selectedDay = 0;

  if (selectedDay === 0) {
    return (weatherDate.textContent = "idag, " + new Date(data.hourly.time[24]).toLocaleDateString("sv-SE", { day: "numeric", month: "long" }));
  }
  if (selectedDay === 1) {
    return (weatherDate.textContent = "Imorgon, " + new Date(data.hourly.time[24]).toLocaleDateString("sv-SE", { day: "numeric", month: "long" }));
  } else {
    return (weatherDate.textContent = new Date(data.hourly.time[24]).toLocaleDateString("sv-SE", { day: "numeric", month: "long" }));
  }

  /*if (todaysWeatherHTML) {
      weatherContainer = todaysWeatherHTML;
      return;
    }*/

  /* fetch weatherToday data*/
  async function weatherToday() {
    const data = await getWeatherData();
    weatherContainer.innerHTML = "";
    weatherDate.textContent = "Idag, " + new Date(data.hourly.time[0]).toLocaleDateString("sv-SE", { day: "numeric", month: "long" });
    previous.forEach((button) => {
      button.disabled = true;
    });
    next.forEach((button) => {
      button.disabled = false;
    });

    current.style.display = "";
    currentNow.textContent = "Just nu";
    currentTemperature.textContent = Math.round(data.current.temperature_2m) + "°";
    currentIcon.src = "images/weather/" + weatherIconDayOrNight(data.current.weather_code, data.current.is_day);
    currentDescription.textContent = weatherDescriptions[data.current.weather_code];
    currentWind.textContent = Math.round(data.current.wind_speed_10m) + "m/s";
    currentPrecipitation.textContent = data.current.precipitation + "mm";

    const nextHourIndex = data.hourly.time.findIndex((time) => time > data.current.time);
    for (let i = nextHourIndex; i < 24; i++) {
      const row = weatherTemplate.content.cloneNode(true);
      row.querySelector(".weatherpage-hour").textContent = data.hourly.time[i].slice(11, 16);
      row.querySelector(".weatherpage_icon").src = "images/weather/" + weatherIconDayOrNight(data.hourly.weather_code[i], data.hourly.is_day[i]);
      row.querySelector(".weatherpage_temperature").textContent = Math.round(data.hourly.temperature_2m[i]) + "°";
      row.querySelector(".weatherpage_description").textContent = weatherDescriptions[data.hourly.weather_code[i]];
      row.querySelector(".weatherpage_precipitation").textContent = data.hourly.precipitation[i] + "mm";
      row.querySelector(".weatherpage_wind_speed").textContent = Math.round(data.hourly.wind_speed_10m[i]) + "m/s";
      weatherContainer.appendChild(row);
    }
  }

  async function weatherWeekDays() {
    const data = await getWeatherData();
    weatherContainer.innerHTML = "";
    current.style.display = "none";
    previous.forEach((button) => {
      button.disabled = false;
    });
    next.forEach((button) => {
      if (selectedDay === 6) {
        return (button.disabled = true);
      } else {
        return (button.disabled = false);
      }
    });

    for (let i = 24; i < 48; i++) {
      const row = weatherTemplate.content.cloneNode(true);
      row.querySelector(".weatherpage-hour").textContent = data.hourly.time[i].slice(11, 16);
      row.querySelector(".weatherpage_icon").src = "images/weather/" + weatherIconDayOrNight(data.hourly.weather_code[i], data.hourly.is_day[i]);
      row.querySelector(".weatherpage_temperature").textContent = Math.round(data.hourly.temperature_2m[i]) + "°";
      row.querySelector(".weatherpage_description").textContent = weatherDescriptions[data.hourly.weather_code[i]];
      row.querySelector(".weatherpage_precipitation").textContent = data.hourly.precipitation[i] + "mm";
      row.querySelector(".weatherpage_wind_speed").textContent = Math.round(data.hourly.wind_speed_10m[i]) + "m/s";
      weatherContainer.appendChild(row);
    }
  }

  weatherToday();
  weatherWeekDays();
}

weatherPage();
