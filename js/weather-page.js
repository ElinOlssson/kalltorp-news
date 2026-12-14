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

  function createDateOptions() {
    for (let i = 0; i < 7; i++) {
      const selectedDate = new Date();
      selectedDate.setDate(selectedDate.getDate() + i);

      const date = selectedDate.toLocaleDateString("sv-SE", {
        day: "numeric",
        month: "long",
      });

      const weekday = selectedDate.toLocaleDateString("sv-SE", {
        weekday: "long",
      });

      const option = document.createElement("option");
      option.value = i;

      if (i === 0) {
        option.textContent = "Idag, " + date;
      } else if (i === 1) {
        option.textContent = "Imorgon, " + date;
      } else {
        option.textContent = weekday + ", " + date;
      }

      weatherDate.appendChild(option);
    }
  }

  createDateOptions();

  /* Hämtar ny data om den valda dagen inte har besökts tidigare
eller om det har gått mer än 15 minuter sen datan hämtades. */
  async function getCachedWeather() {
    if (cachedData[selectedDay] === undefined || Date.now() - lastFetched[selectedDay] >= cacheTime) {
      console.log("Hämtar ny data från API");
      const selectedDate = new Date();
      selectedDate.setDate(selectedDate.getDate() + selectedDay);

      const date = selectedDate.toLocaleDateString("sv-SE");

      cachedData[selectedDay] = await getWeatherData(date, date);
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

  weatherDate.addEventListener("change", () => {
    selectedDay = Number(weatherDate.value);
    renderWeather();
  });

  /*funktion för att visa rätt datum och veckodag beroende på vilken dag man har navigerat till*/
  function renderDate() {
    weatherDate.value = selectedDay;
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
    renderDate();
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

    if (nextHourIndex !== -1) {
      renderWeatherRows(data, nextHourIndex, data.hourly.time.length);
    }
  }

  /*function för att hämta innehåll för alla veckodagar */
  async function weatherWeekDays() {
    const data = await getCachedWeather();
    weatherContainer.innerHTML = "";
    renderDate();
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
    const startIndex = 0;
    const endIndex = data.hourly.time.length;
    renderWeatherRows(data, startIndex, endIndex);
  }

  async function renderWeather() {
    try {
      if (selectedDay === 0) {
        await weatherToday();
      } else {
        await weatherWeekDays();
      }
    } catch (error) {
      console.error(error);

      current.style.display = "none";

      weatherContainer.textContent = "Det gick inte att hämta väderinformationen. Försök igen senare.";
    }
  }

  renderWeather();
}

weatherPage();
