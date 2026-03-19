import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null); // clear old data

    try {
      const res = await fetch(
        `https://wttr.in/${city}?format=j1`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      console.log(data);
      setWeather(data.data.current_condition[0]);

    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div
    style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to right, #4facfe, #00f2fe)"
    }}
  >
    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        textAlign: "center",
        width: "320px"
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "20px" }}>
        Weather App 🌤️
      </h1>

      <input
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: "#f1f1f1",
          color: "#333",
          marginBottom: "15px"
        }}
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") fetchWeather();
        }}
      />

      <button
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "none",
          background: "#4facfe",
          color: "white",
          cursor: "pointer",
          transition: "0.3s"
        }}
        onClick={fetchWeather}
        onMouseOver={(e) => (e.target.style.background = "#007bff")}
        onMouseOut={(e) => (e.target.style.background = "#4facfe")}
      >
        Search
      </button>

      {/* Loading */}
      {loading && <p style={{ marginTop: "15px" }}>Loading...</p>}

      {/* Error */}
      {error && (
        <p style={{ color: "red", marginTop: "15px" }}>{error}</p>
      )}

      {/* Weather Data */}
      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2 style={{ color: "#333", marginBottom: "20px" }}>
            {city.charAt(0).toUpperCase() + city.slice(1)} 
          </h2>

          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {weather.temp_C}°C{" "}
            {weather.temp_C > 25 ? "☀️" : "🌧️"}
          </p>

          <p style={{ marginTop: "10px", color: "#555" }}>
            {weather.weatherDesc[0].value}
          </p>
        </div>
      )}
    </div>
  </div>
);
}

export default App;