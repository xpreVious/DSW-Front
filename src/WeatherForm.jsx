import React from "react";

function WeatherForm({ city, setCity, getWeather, warning }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    getWeather();
  };

  return (
    <form className="main-info" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Wpisz nazwę miasta..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit">Wyślij</button>
      <p className="warning">{warning}</p>
    </form>
  );
}

export default WeatherForm;
