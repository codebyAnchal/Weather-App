async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "d9ec4afac61e289d2d9972693c172e1f"; // 👈 replace this if needed
  const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    // See data in DevTools

  if (data.cod === 200) {
      const icon = data.weather[0].icon;
      const iconUrl = `http://openweathermap.org/img/wn/${icon}@2x.png`;
    
      document.getElementById("weatherResult").innerHTML = `
        <h2>Weather in ${data.name}</h2>
        <img src="${iconUrl}" alt="Weather Icon">
        <p><strong>${data.weather[0].main}</strong>: ${data.weather[0].description}</p>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>🌡️ Min: ${data.main.temp_min}°C / Max: ${data.main.temp_max}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
        <p>📍 Country: ${data.sys.country}</p>
        <p>🕒 Date & Time: ${new Date().toLocaleString()}</p>
      `;
    
    
    } else {
      document.getElementById("weatherResult").innerHTML = "City not found!";
    }
  } catch (error) {
    console.error("Error:", error);
    document.getElementById("weatherResult").innerHTML = "Something went wrong!";
  }
}
