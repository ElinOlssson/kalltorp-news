async function weatherPage() {
  const data = await getWeatherData();

  const currentNow = document.querySelector(".weatherpage-current_now");

  const currentTemperature = document.querySelector(
    ".weatherpage-current_temperature",
  );

  const currentIcon = document.querySelector(".weatherpage-current_icon");

  const currentDescription = document.querySelector(
    ".weatherpage-current_description",
  );

  /*current section*/
  currentNow.textContent = "Just nu";
  currentTemperature.textContent =
    Math.round(data.current.temperature_2m) + "°";
  currentIcon.src = "images/weather/" + weatherIconDayOrNight(
    data.current.weather_code,
    data.current.is_day,
  );
  currentDescription.textContent =
    weatherDescriptions[data.current.weather_code];

  /*rest of the days weatherdata*/
}

weatherPage();
