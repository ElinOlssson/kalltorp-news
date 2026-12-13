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

  let selectedDay = 0;

  let cachedData = {};
  let lastFetched = {};
  let weatherCache = {};
  const cacheTime = 15 * 60 * 1000;

  /* Hämtar ny data om den valda dagen inte har besökts tidigare
eller om det har gått mer än 15 minuter sen datan hämtades. */
  async function getCachedWeather() {
    if (cachedData[selectedDay] === undefined || Date.now() - lastFetched[selectedDay] >= cacheTime) {
      console.log("Hämtar ny data från API");
      cachedData[selectedDay] = await getWeatherData();
      lastFetched[selectedDay] = Date.now();
      delete weatherCache[selectedDay];
    } else {
      console.log("Använder sparad API-data");
    }
    return cachedData[selectedDay];
  }

  /* Knappar för navigering*/
  /* Går tillbaka en dag om användaren inte redan är på dagens datum */
  previous.forEach((button) => {
    button.addEventListener("click", () => {
      if (selectedDay > 0) {
        selectedDay--;
        renderWeather();
      }
    });
  });
  /* Går framåt en dag om användaren inte redan är på sista dagen */
  next.forEach((button) => {
    button.addEventListener("click", () => {
      if (selectedDay < 6) {
        selectedDay++;
        renderWeather();
      }
    });
  });

  /*funktion för att visa rätt datum och veckodag beroende på vilken dag man har navigerat till*/
  function renderDate(data) {
    const selectedDate = new Date(data.hourly.time[selectedDay * 24]);
    const date = selectedDate.toLocaleDateString("sv-SE", {
      day: "numeric",
      month: "long",
    });

    const weekday = selectedDate.toLocaleDateString("sv-SE", {
      weekday: "long",
    });

    if (selectedDay === 0) {
      weatherDate.textContent = "idag, " + date;
    } else if (selectedDay === 1) {
      weatherDate.textContent = "Imorgon, " + date;
    } else {
      weatherDate.textContent = weekday + ", " + date;
    }
  }
  /* Loopar igenom väderdatan, skapar väderraderna och sparar
HTML för den valda dagen. om det redan finns HTML för dagen ersätts den inte. */
  function renderWeatherRows(data, startIndex, endIndex) {
    if (weatherCache[selectedDay] !== undefined) {
      weatherContainer.innerHTML = weatherCache[selectedDay];
      return;
    }
    for (let i = startIndex; i < endIndex; i++) {
      const row = weatherTemplate.content.cloneNode(true);
      row.querySelector(".weatherpage-hour").textContent = data.hourly.time[i].slice(11, 16);
      row.querySelector(".weatherpage_icon").src = "images/weather/" + weatherIconDayOrNight(data.hourly.weather_code[i], data.hourly.is_day[i]);
      row.querySelector(".weatherpage_temperature").textContent = Math.round(data.hourly.temperature_2m[i]) + "°";
      row.querySelector(".weatherpage_description").textContent = weatherDescriptions[data.hourly.weather_code[i]];
      row.querySelector(".weatherpage_precipitation").textContent = data.hourly.precipitation[i] + "mm";
      row.querySelector(".weatherpage_wind_speed").textContent = Math.round(data.hourly.wind_speed_10m[i]) + "m/s";
      weatherContainer.appendChild(row);
    }
    weatherCache[selectedDay] = weatherContainer.innerHTML;
  }

  /* fetch weatherToday data*/
  async function weatherToday() {
    const data = await getCachedWeather();
    weatherContainer.innerHTML = "";
    renderDate(data);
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
    renderWeatherRows(data, nextHourIndex, 24);
  }

  /*function för att hämta innehåll för alla veckodagar */
  async function weatherWeekDays() {
    const data = await getCachedWeather();
    weatherContainer.innerHTML = "";
    renderDate(data);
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

    const startIndex = selectedDay * 24;
    const endIndex = startIndex + 24;
    renderWeatherRows(data, startIndex, endIndex);
  }

  function renderWeather() {
    if (selectedDay === 0) {
      weatherToday();
    } else {
      weatherWeekDays();
    }
  }

  renderWeather();
}

weatherPage();
