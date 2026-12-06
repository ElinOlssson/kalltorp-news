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
      temperature.textContent = data.current.temperature_2m + "°C";
    } else {
      temperature.textContent =
        data.hourly.temperature_2m[startIndex + index - 1] + "°C";
    }
  });

  const hours = document.querySelectorAll(".weather-time_current, .weather-time_hour");

  hours.forEach((hour, index) => {
    if (index === 0) {
      hour.textContent = 'Just nu';
    } else {
      hour.textContent = data.hourly.time[startIndex + index - 1].slice(11, 16);
    }
  })


}

getWeatherData();
