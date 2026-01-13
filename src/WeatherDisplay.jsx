import React from "react";

function WeatherDisplay({ weatherData }) {
  if (!weatherData) return null;

  const getWeatherImage = (id) => {
    if (!id) return "/assets/img/unknown.png";
    if (id >= 200 && id < 300) return "/src/assets/img/thunderstorm.png";
    if (id >= 300 && id < 400) return "/src/assets/img/drizzle.png";
    if (id >= 500 && id < 600) return "/src/assets/img/rain.png";
    if (id >= 600 && id < 700) return "/src/assets/img/ice.png";
    if (id >= 700 && id < 800) return "/src/assets/img/fog.png";
    if (id === 800) return "/src/assets/img/sun.png";
    if (id > 800 && id < 900) return "/src/assets/img/cloud.png";
    return "/src/assets/img/unknown.png";
  };

  return (
    <>
      <h3 className="city-name">{weatherData.city}</h3>
      <div className="headings">
        <p>Pogoda: {weatherData.weather}</p>
        <p>Temperatura: {weatherData.temperature}</p>
        <p>Wilgotność: {weatherData.humidity}</p>
      </div>
      <div className="weather-info">
        <img
          src={getWeatherImage(weatherData.id)}
          alt="Obrazek przedstawiający pogodę"
          className="photo"
        />
      </div>
    </>
  );
}

export default WeatherDisplay;
