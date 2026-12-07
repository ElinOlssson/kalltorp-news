async function getArticles() {
  //Hämtar articles.json filen
  const response = await fetch("data/articles.json");
  const articles = await response.json();

  //hämtar containern & template taggen där jag ska lägga in card infon
  const articleContainer = document.querySelector(".article_cards");
  const articleTemplate = document.querySelector("#article-template");

  //Visar bara de 3 senaste articlarna på sidan
  const latestArticles = articles.slice(0, 3);

  //Hämtar de 3 senaste artiklarna
  latestArticles.forEach((article) => {
    //Skapar en kopia av min HTML-mall och sparar den i variabeln card
    const card = articleTemplate.content.cloneNode(true);
    card.querySelector("img").src = article.image;
    card.querySelector("img").alt = article.title;
    card.querySelector("p").textContent = article.title;
    card.querySelector("h3").textContent = article.h3;
    card.querySelector("time").textContent = article.date;
    card.querySelector("time").dateTime = article.date;

    articleContainer.appendChild(card);
  });
}

getArticles();

const weatherCodes = {
  0: "clear-day.svg",
  1: "mostly-clear-day.svg",
  2: "partly-cloudy-day.svg",
  3: "cloudy.svg",
  45: "fog.svg",
  48: "fog.svg",
  51: "drizzle.svg",
  53: "drizzle.svg",
  55: "drizzle.svg",
  56: "sleet.svg",
  57: "sleet.svg",
  61: "rain.svg",
  63: "rain.svg",
  65: "extreme-rain.svg",
  66: "sleet.svg",
  67: "sleet.svg",
  71: "snow.svg",
  73: "snow.svg",
  75: "snow.svg",
  77: "snow.svg",
  80: "rain.svg",
  81: "rain.svg",
  82: "extreme-rain.svg",
  85: "snow.svg",
  86: "snow.svg",
  95: "thunderstorms.svg",
  96: "thunderstorms-rain.svg",
  99: "thunderstorms-rain.svg",
};

const weatherDescriptions = {
  0: "Klart",
  1: "Mestadels klart",
  2: "Delvis molnigt",
  3: "Molnigt",
  45: "Dimma",
  48: "Frostdimma",
  51: "Lätt duggregn",
  53: "Måttligt duggregn",
  55: "Kraftigt duggregn",
  56: "Lätt underkylt duggregn",
  57: "Kraftigt underkylt duggregn",
  61: "Lätt regn",
  63: "Måttligt regn",
  65: "Kraftigt regn",
  66: "Lätt underkylt regn",
  67: "Kraftigt underkylt regn",
  71: "Lätt snöfall",
  73: "Måttligt snöfall",
  75: "Kraftigt snöfall",
  77: "Snökorn",
  80: "Lätta regnskurar",
  81: "Måttliga regnskurar",
  82: "Kraftiga regnskurar",
  85: "Lätta snöbyar",
  86: "Kraftiga snöbyar",
  95: "Åska",
  96: "Åska med lätt hagel",
  99: "Åska med kraftigt hagel",
};

const weatherCodesNight = {
  0: "clear-night.svg",
  1: "mostly-clear-night.svg",
  2: "partly-cloudy-night.svg",
};

function weatherIconDayOrNight(weatherCode, is_day) {
  if (is_day === 0 && weatherCodesNight[weatherCode]) {
    return weatherCodesNight[weatherCode];
  } else {
    return weatherCodes[weatherCode];
  }
}

async function getWeatherData() {
  const response = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=57.71747&longitude=12.02439&hourly=temperature_2m,weather_code,precipitation_probability,is_day&models=best_match&current=weather_code,temperature_2m,precipitation,is_day&timezone=auto&forecast_days=3",
  );
  const data = await response.json();
  console.log(data);

  const temperatures = document.querySelectorAll(
    ".weather-current_temperature, .weather-time_temperature",
  );

  const startIndex = data.hourly.time.findIndex((time) => {
    return time > data.current.time;
  });

  temperatures.forEach((temperature, index) => {
    if (index === 0) {
      temperature.textContent = Math.round(data.current.temperature_2m) + "°";
    } else {
      temperature.textContent =
        Math.round(data.hourly.temperature_2m[startIndex + index - 1]) + "°";
    }
  });

  const hours = document.querySelectorAll(
    ".weather-current_hour, .weather-time_hour",
  );

  hours.forEach((hour, index) => {
    if (index === 0) {
      hour.textContent = "Just nu";
    } else {
      hour.textContent = data.hourly.time[startIndex + index - 1].slice(11, 16);
    }
  });
  console.log(temperatures.length);
  console.log(hours.length);

  const icons = document.querySelectorAll(
    ".weather-current_icon, .weather-time_icon",
  );

  icons.forEach((icon, index) => {
    if (index === 0) {
      icon.src =
        "images/weather/" +
        weatherIconDayOrNight(data.current.weather_code, data.current.is_day);
    } else {
      icon.src =
        "images/weather/" +
        weatherIconDayOrNight(
          data.hourly.weather_code[startIndex + index - 1],
          data.hourly.is_day[startIndex + index - 1],
        );
    }
  });

  const description = document.querySelector(".weather-current_description");
  description.textContent = weatherDescriptions[data.current.weather_code];
}

getWeatherData();

const weatherSite = document.querySelector(".main-right-weather");

weatherSite.addEventListener("click", () => {
  window.location.href = "weather.html";
});