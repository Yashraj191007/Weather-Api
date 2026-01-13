const axios = require('axios');

class WeatherService {
  async getWeather(cityName) {
    try {
      // Using Open-Meteo API (free, no API key required)
      const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
      
      // Get coordinates for the city
      const geoResponse = await axios.get(geocodingUrl);
      
      if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
        throw new Error(`City "${cityName}" not found`);
      }
      
      const location = geoResponse.data.results[0];
      const { latitude, longitude, name, country } = location;
      
      // Get weather data
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
      
      const weatherResponse = await axios.get(weatherUrl);
      const current = weatherResponse.data.current;
      
      return {
        location: { name, country },
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        weatherCode: current.weather_code,
        time: current.time
      };
      
    } catch (error) {
      if (error.response) {
        throw new Error(`API Error: ${error.response.status} ${error.response.statusText}`);
      } else if (error.request) {
        throw new Error('Network Error: Unable to connect to weather service');
      } else {
        throw error;
      }
    }
  }

  getWeatherDescription(code) {
    const weatherCodes = {
      0: 'Clear sky ☀️',
      1: 'Mainly clear 🌤️',
      2: 'Partly cloudy ⛅',
      3: 'Overcast ☁️',
      45: 'Fog 🌫️',
      48: 'Depositing rime fog 🌫️',
      51: 'Light drizzle 🌦️',
      53: 'Moderate drizzle 🌦️',
      55: 'Dense drizzle 🌦️',
      61: 'Slight rain 🌧️',
      63: 'Moderate rain 🌧️',
      65: 'Heavy rain 🌧️',
      71: 'Slight snow ❄️',
      73: 'Moderate snow ❄️',
      75: 'Heavy snow ❄️',
      95: 'Thunderstorm ⛈️'
    };
    
    return weatherCodes[code] || `Unknown (${code})`;
  }
}

module.exports = WeatherService;