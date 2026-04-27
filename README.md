# Weather Finder

En modern, responsive väderapp som visar aktuellt väder, timprognos och 5-dagars prognos för svenska städer.

## 🎯 Features

✅ **Aktuell väder** - Temperatur, väder, känns-som, vind, luftfuktighet, lufttryck, sikt, sol- upp/ned
✅ **Timprognos** - Anpassbar timperiod (3-12 timmar)
✅ **24h timeline** - Komplett tidslinje för nästa dag
✅ **5-dagars prognos** - Daglig min/max temperatur
✅ **Favoritstadig** - Spara och ladda favoritstadig snabbt
✅ **Vägalternativ** - Växla mellan m/s och km/h
✅ **Responsiv design** - Fungerar på mobil, tablet och desktop
✅ **Dynamisk tema** - Bakgrunder ändras baserat på väder
✅ **Svenska texter** - Fullt lokaliserad UI och väderövercättning
✅ **Offline favorites** - Sparade favoriter via localStorage

## 🚀 Quick Start

1. Öppna `index.html` i webbläsaren
2. Sök efter en stad eller klicka på snabbvals-knapparna
3. Välj timperiod för prognos
4. Spara favoritstadig med "Spara stad" knappen

## 📁 Project Structure

```
├── index.html                  # HTML-struktur
├── src/
│   ├── css/
│   │   └── style.css          # Styling & responsiv design
│   └── js/
│       ├── script.js          # Main application logic
│       ├── api.js             # OpenWeatherMap API integration
│       ├── config.js          # Centralized configuration
│       ├── utils.js           # Utility functions
│       └── storage.js         # localStorage management
├── MAINTENANCE.md              # Developer guide
├── README.md                   # This file
└── .git/                       # Git repository
```

## 🔧 Development

For detailed development information, se [MAINTENANCE.md](./MAINTENANCE.md)

### Tech Stack
- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, CSS Variables, Media Queries
- **JavaScript ES6** - Modules, async/await, destructuring
- **API** - OpenWeatherMap 2.5 (Free Tier)

### Code Organization
```javascript
// State Management
const appState = { currentWindUnit, latestWeatherData, latestForecastData };

// Modular Functions
import { formatTemperature } from './utils.js';
import { addFavoriteCity } from './storage.js';
import { fetchWeatherData } from './api.js';

// Event-Driven
dom.weatherForm.addEventListener('submit', fetchAndRenderWeather);

// Data Flow
fetchWeatherData → apiStateState → rerenderWeather → DOM
```

## 📝 Adding Features

### Add a New City Alias
Edit `config.js`:
```javascript
export const CITY_ALIASES = {
    // ... existing
    örebro: 'Örebro'
};
```

### Add a New Weather Translation
Edit `config.js`:
```javascript
export const WEATHER_TRANSLATIONS = {
    // ... existing
    'light sleet': 'Latt snöblandat regn'
};
```

### Change Default City
Edit `config.js`:
```javascript
export const DEFAULT_CITY = 'Malmö'; // was 'Stockholm'
```

## 🎨 Customization

### Colors & Theme
Edit `style.css`:
- `:root` variables for colors
- `body[data-weather='*']` for weather-specific themes
- Weather-specific `.weather-theme-*` classes

### Typography
- Headers: `clamp()`-based fluid scaling
- Base fonts: Manrope (body), Space Grotesk (headings)
- Available via Google Fonts CDN

## 🔒 Performance & Security

- **Efficient DOM Updates**: Template literals + `.join()` instead of element-by-element
- **Cached DOM References**: All DOM elements cached in `dom` object
- **Modular Code**: Each module independently testable
- **URL Encoding**: City names properly encoded with `encodeURIComponent()`

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### App doesn't load weather
- Check browser console (F12) for errors
- Verify API key in `config.js` is valid
- Check internet connection
- Try searching for "Stockholm" to test

### Styles not applying
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache
- Check that `style.css` is loaded

### Favorites not saving
- Check if localStorage is enabled
- Try different browser/incognito mode
- Check console for storage errors

## 📊 Data Retrieved from API

### Current Weather (immediate)
- Temperature, feels-like, description
- Wind, humidity, pressure
- Visibility, sunrise/sunset
- Weather icon

### Forecast (5 days, hourly)
- 3-hourly entries for 5 days
- Temperature, weather, wind
- Grouped by day for daily view
- First 8 entries for 24h timeline

## 🌍 Supported Cities

Any city supported by OpenWeatherMap API, plus Swedish aliases:
- Stockholm, Göteborg, Malmö, Uppsala
- Linköping, Jönköping, Västerås, Örebro
- (Add more aliases in `config.js` under `CITY_ALIASES`)

## 📄 License

This project is for educational purposes.

## 🔗 Resources

- [OpenWeatherMap API](https://openweathermap.org/api)
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

---

**Senaste uppdatering:** 27 april 2026
**Version:** 2.0 (Refactored for maintainability)
