const apiKey = 'YOUR_API_KEY_HERE'; // <- remember to get your free API key from openweathermap.org !!!

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const unit = document.getElementById("unitSelect").value;
  const unitSymbol = unit === "imperial" ? "℉" : "℃";

  if (!city) {
    alert("Please enter a city.");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    const updatedAt = new Date(data.dt * 1000).toLocaleString();

    document.getElementById("weatherResult").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p><strong>📍 Coordinates:</strong> ${data.coord.lat}, ${data.coord.lon}</p>
      <p><strong>🌡️ Temperature:</strong> ${data.main.temp} ${unitSymbol}</p>
      <p><strong>🌤️ Weather:</strong> ${data.weather[0].description} <img class="weather-icon" src="${iconUrl}" alt="Weather icon" /></p>
      <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
      <p><strong>💨 Wind:</strong> ${data.wind.speed} m/s</p>
      <p><strong>⏰ Last updated:</strong> ${updatedAt}</p>
    `;
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}
