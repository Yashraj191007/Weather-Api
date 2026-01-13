# Weather CLI

A simple and elegant Node.js command-line application that provides current weather information for any city worldwide.

## Features

- 🌍 **Global Coverage** - Get weather data for cities worldwide
- 🌡️ **Comprehensive Data** - Temperature, humidity, wind speed, and weather conditions
- 🔍 **Smart Search** - Intelligent city lookup with geocoding
- ❌ **Error Handling** - Graceful handling of network issues and invalid inputs
- 🎨 **Clean Output** - Beautiful, emoji-enhanced console display
- 🆓 **Free API** - Uses Open-Meteo API with no API key required
- 📦 **Modular Design** - Clean separation between CLI and API logic

## Prerequisites

- Node.js 14.0 or higher
- npm (comes with Node.js)
- Internet connection

## Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd weather-cli
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Usage

### Basic Usage

```bash
node index.js "City Name"
```

### Examples

```bash
# Get weather for a major city
node index.js "London"

# City with spaces (use quotes)
node index.js "New York"

# City with country for disambiguation
node index.js "Paris, France"

# International cities
node index.js "Tokyo"
node index.js "São Paulo"
```

### Using npm scripts

```bash
# Alternative way to run
npm start "Berlin"
```

## Sample Output

```
🔍 Looking up weather for London...

🌤️  Weather Report
==============================
📍 Location: London, United Kingdom
🌡️  Temperature: 15.2°C
💧 Humidity: 73%
💨 Wind Speed: 12.5 km/h
📅 Time: 2024-01-13T14:30
🔢 Weather: Partly cloudy ⛅
```

## Error Handling

The application provides helpful error messages for common issues:

- **Missing city name**: Shows usage instructions
- **City not found**: Suggests checking spelling
- **Network issues**: Advises checking internet connection
- **API errors**: Displays relevant error information

## Project Structure

```
weather-cli/
├── index.js           # Main CLI application
├── weatherService.js  # Weather API service class
├── package.json       # Project configuration
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## API Information

This application uses the [Open-Meteo API](https://open-meteo.com/):

- ✅ **Free to use** - No cost or registration required
- ✅ **No API key needed** - Works out of the box
- ✅ **Reliable** - High uptime and fast response times
- ✅ **Accurate** - Professional weather data sources

## Development

### Architecture

- **index.js**: Handles command-line interface, argument parsing, and output formatting
- **weatherService.js**: Contains the `WeatherService` class that manages API calls and data processing

### Adding Features

The modular design makes it easy to extend:

- Add new weather parameters in `weatherService.js`
- Modify output formatting in `index.js`
- Add new CLI options by extending argument parsing

## Troubleshooting

### Common Issues

**"City not found" error**
- Check spelling of the city name
- Try adding country name: "Springfield, USA"
- Use the most common name for the city

**Network errors**
- Verify internet connection
- Check if firewall is blocking the application
- Try again after a few moments

**Command not recognized**
- Ensure Node.js is installed: `node --version`
- Make sure you're in the correct directory
- Verify dependencies are installed: `npm install`

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

---

**Made with ❤️ using Node.js and Open-Meteo API**
Yashraj Jagtap