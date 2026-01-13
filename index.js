const WeatherService = require('./weatherService');

// Get city from command line arguments
const city = process.argv[2];

// Check if city is provided
if (!city) {
  console.error('❌ Please provide a city name');
  console.log('Usage: node index.js <city-name>');
  console.log('Example: node index.js "New York"');
  process.exit(1);
}

async function main() {
  const weatherService = new WeatherService();
  
  try {
    console.log(`🔍 Looking up weather for ${city}...`);
    
    const weatherData = await weatherService.getWeather(city);
    
    // Display weather information
    console.log('\n🌤️  Weather Report');
    console.log('='.repeat(30));
    console.log(`📍 Location: ${weatherData.location.name}, ${weatherData.location.country}`);
    console.log(`🌡️  Temperature: ${weatherData.temperature}°C`);
    console.log(`💧 Humidity: ${weatherData.humidity}%`);
    console.log(`💨 Wind Speed: ${weatherData.windSpeed} km/h`);
    console.log(`📅 Time: ${weatherData.time}`);
    console.log(`🔢 Weather: ${weatherService.getWeatherDescription(weatherData.weatherCode)}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.message.includes('not found')) {
      console.error('Please check the spelling and try again');
    } else if (error.message.includes('Network Error')) {
      console.error('Please check your internet connection');
    }
    process.exit(1);
  }
}

main();