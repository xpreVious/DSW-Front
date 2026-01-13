import React, { useState } from "react";
import axios from "axios";
import WeatherForm from "./WeatherForm";
import WeatherDisplay from "./WeatherDisplay";
import "./App.css";

const API_LINK = "https://api.openweathermap.org/data/2.5/weather?q=";
const API_KEY = ""; // Wklej tutaj swój klucz API
const API_UNITS = "&units=metric";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [warning, setWarning] = useState("");
  const getWeather = async () => {
    if (!city.trim()) {
      setWarning("Wpisz nazwę miasta!");
      setWeatherData(null);
      return;
    }

    try {
      const res = await axios.get(`${API_LINK}${city}&appid=${API_KEY}${API_UNITS}`);
      const data = res.data;

      setWeatherData({
        city: data.name,
        weather: data.weather[0].main,
        temperature: Math.round(data.main.temp) + "°C",
        humidity: data.main.humidity + "%",
        id: data.weather[0].id,
      });

      setWarning("");
      setCity("");
    } catch (error) {
      setWarning("Nie znaleziono miasta!");
      setWeatherData(null);
    }
  };

  return (
    <div className="wrapper">
      <div className="top">
        <h1>Weather App</h1>
        <WeatherForm
          city={city}
          setCity={setCity}
          getWeather={getWeather}
          warning={warning}
        />
      </div>
      <div className="bottom">
        <WeatherDisplay weatherData={weatherData} />
      </div>
    </div>
  );
}

export default App;