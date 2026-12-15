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

//kollar om det är natt och isåfall vilken nattikon. 
function weatherIconDayOrNight(weatherCode, is_day) {
  if (is_day === 0 && weatherCodesNight[weatherCode]) {
    return weatherCodesNight[weatherCode];
  } else {
    return weatherCodes[weatherCode];
  }
}

/* Hämtar api data sen när jag kallar på funktionen skickar jag in datum så den hämtar api datan för den dagen. Om inga datum anges hämtas väderdata för idag och imorgon. */
async function getWeatherData(startDate, endDate) {
  let url =
    "https://api.open-meteo.com/v1/forecast?latitude=57.71747&longitude=12.02439&hourly=temperature_2m,weather_code,precipitation_probability,is_day,precipitation,wind_speed_10m,wind_direction_10m,apparent_temperature,wind_gusts_10m&models=best_match&current=weather_code,temperature_2m,precipitation,is_day,wind_speed_10m&timezone=auto&wind_speed_unit=ms";

  if (startDate && endDate) {
    url += `&start_date=${startDate}&end_date=${endDate}`;
  } else {
    url += "&forecast_days=2";
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Det gick inte att hämta väderdata"); //felhantering
  }
  const data = await response.json();
  console.log("Hämtat datum:", data.hourly.time[0].slice(0, 10));
  return data;
}
