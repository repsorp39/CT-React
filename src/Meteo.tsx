import { useMemo, useState } from "react";
import "../src/App.css";

interface WeatherInfo {
  temp: number;
  humidity: number;
  condition: "sunny" | "cloudy" | "rainy" | "snowy";
}

const weatherData: Record<string, WeatherInfo> = {
  Cotonou: { temp: 31, humidity: 78, condition: "sunny" },
  Paris: { temp: 14, humidity: 62, condition: "cloudy" },
  Tokyo: { temp: 22, humidity: 55, condition: "rainy" },
  Montreal: { temp: -3, humidity: 80, condition: "snowy" },
};

const cities = Object.keys(weatherData);

const condition = {
  sunny: "🌞",
  cloudy: "☁️",
  rainy: "🌧️",
  snowy: "❄️",
};

export function Meteo() {
  const [selectedCity, setSelectedCity] = useState("Cotonou");
  const [loading, setLoading] = useState(false);

  const selectedWeatherInfo = useMemo(() => {
    return weatherData[selectedCity];
  }, [selectedCity]);

  const simulateLoading = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setLoading(false);
  };

  return (
    <section className="meteo-container">
      <div className="meteo-card">
        <h1>Dashboard Météo</h1>

        <div className="buttons-controls">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {cities.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>

          <button onClick={simulateLoading}>Actualiser</button>
        </div>

        {loading ? (
          <div className="loading">Chargement...</div>
        ) : (
          <section className="weather-info">
            <h2>{selectedCity}</h2>

            <div className="weather-grid">
              <div className="weather-item">
                <span>Température</span>
                <strong>{selectedWeatherInfo.temp}°C</strong>
              </div>

              <div className="weather-item">
                <span>Humidité</span>
                <strong>{selectedWeatherInfo.humidity}%</strong>
              </div>

              <div className="weather-item">
                <span>Conditions</span>
                <strong>{condition[selectedWeatherInfo.condition]}</strong>
              </div>
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
