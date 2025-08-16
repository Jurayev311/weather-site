import React, { useState } from "react";
import { weatherApi } from "../../api";

const Hero = () => {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);

  const search = async (e) => {
    if (e.key === "Enter") {
      const data = await weatherApi(query);
      setWeather(data);
      setQuery("");
      console.log(data);
    }
  };

  return (
    <section className="bg-gradient-to-b from-blue-100 to-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Shahar bo‘yicha ob-havo qidirish 🌍
        </h1>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={search}
          placeholder="Shahar nomini kiriting..."
          className="w-full max-w-md px-5 py-3 rounded-2xl shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        />

        {weather && weather.main && (
          <div className="mt-10 flex justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-6 w-80 text-gray-700">
              <img
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
                className="mx-auto"
              />
              <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
              <p className="text-lg">{weather.weather[0].description}</p>
              <p className="text-4xl font-bold mt-4">
                {Math.round(weather.main.temp)}°C
              </p>
              <div className="mt-4 flex justify-between text-sm text-gray-500">
                <span>💧 Namlik: {weather.main.humidity}%</span>
                <span>💨 Shamol: {weather.wind.speed} m/s</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default React.memo(Hero);
