# Weather Finder - Kodstruktur & Underhål

## 📁 Projektstruktur

```
weather-finder/
├── index.html                  # HTML markup
├── src/
│   ├── css/
│   │   └── style.css          # Styling & responsiv design
│   └── js/
│       ├── script.js          # Main application logic
│       ├── api.js             # OpenWeatherMap API integration
│       ├── config.js          # Centralized configuration & constants
│       ├── utils.js           # Utility functions
│       └── storage.js         # localStorage management
├── MAINTENANCE.md              # Developer guide
├── README.md                   # This file
└── .git/                       # Git repository
```

## 🔧 Moduler

### `src/js/script.js` - Main Application
**Ansvar:** Orchestrering av UI, event listeners, och dataflöde

**Nyckelsektioner:**
- **appState**: Centraliserad state management
- **Event Listeners**: Organiserade nach interaktionstyp
- **Data Functions**: fetch, render och state-uppdatering
- **UI State Functions**: Laddare, felmeddelanden, favoritöversikt

**Format:**
```javascript
// Sektion 1: Imports & Configuration
import { fetchWeatherData } from './api.js';

// Sektion 2: State Management
const appState = { ... };

// Sektion 3: DOM References
const dom = { ... };

// Sektion 4: Event Listeners
dom.weatherForm.addEventListener('submit', ...);

// Sektion 5: Initialization
function initializeApp() { ... }

// Sektion 6: Main Functions
async function fetchAndRenderWeather(city) { ... }

// Sektion 7-9: Render Functions
function renderCurrentWeather(data) { ... }

// Sektion 10: UI State Functions
function displayError(message) { ... }
```

---

### `src/js/config.js` - Centralized Configuration
**Ansvar:** Alla konstanter, inställningar och översättningar

**Innehål:**
- **STORAGE_KEYS**: localStorage nycklar
- **API_CONFIG**: API-inställningar
- **CITY_ALIASES**: Stadens stavningsalternativ
- **WEATHER_TRANSLATIONS**: Väderövercättningar
- **ERROR_MESSAGES**: Felmeddelanden på svenska
- **UI_LABELS**: UI-textetikett
- **METRIC_LABELS**: Vädermetriker

**Fördelar:**
- Enkelt att uppdatera text och inställningar
- Centraplats för alla hårdkodade värden
- Gör det enkelt att lägga till nya språk

---

### `src/js/utils.js` - Utility Functions
**Ansvar:** Dataaformatering, normalisering och transformation

**Funktioner:**
- `capitalizeFirstLetter(text)` - Uppcase första bogstaven
- `formatTemperature(celsius)` - Formatera temp med °C
- `formatWind(msValue, unit)` - Omvandla vind mellan enheter
- `formatTime(unixSeconds)` - Unix timestamp till tid
- `formatDate(unixSeconds)` - Unix timestamp till datum
- `formatVisibility(meters)` - Meter till km
- `resolveCityAlias(city)` - Hantera stavningsalternativ
- `normalizeCityName(city)` - Normalisera stadnavn
- `translateWeatherDescription(desc)` - Väderövercättning
- `normalizeWeatherMain(main)` - Gruppera vädertyper
- `groupForecastByDay(list)` - Gruppera prognos efter dag
- `getTemperatureRange(entries)` - Min/max temp
- `getRepresentativeForecast(entries)` - Mitt-entryval

**Fördelar:**
- Återanvendbar, testbar logik
- Enkelt att ändra formatering
- Renare script.js

---

### `src/js/storage.js` - Local Storage Management
**Ansvar:** Favoritstadens persistence

**Funktioner:**
- `getFavoriteCities()` - Hämta favoriter
- `setFavoriteCities(cities)` - Lagra favoriter
- `addFavoriteCity(city)` - Lägg till favorit
- `removeFavoriteCity(city)` - Ta bort favorit
- `isFavorited(city)` - Kontrollera om favorit
- `clearFavorites()` - Rensa alla favoriter

**Fördelar:**
- Centraliserad felhantering
- Enkelt att ändra lagringmekanism
- Testbar logik

---

### `src/js/api.js` - API Integration
**Ansvar:** OpenWeatherMap API-anrop

**Funktioner:**
- `fetchWeatherData(city)` - Hämta aktuell väder
- `fetchForecastData(city)` - Hämta 5-dagars prognos

**Fördelar:**
- Centraliserad API-logik
- Lätt att byta API
- Konsekvent URL-byggning

---

## 🔄 Dataflöde

```
User Interaction (Click, Submit, Change)
         ↓
Event Listener (in script.js)
         ↓
fetchAndRenderWeather(city)
         ↓
fetchWeatherData(city) + fetchForecastData(city) [api.js]
         ↓
Update appState
         ↓
rerenderWeather()
         ↓
render*() Functions (renderCurrentWeather, renderQuickForecast, etc)
         ↓
DOM Updated
```

## 📝 Best Practices

### Adding New Features

1. **Nye konstanter?** ➜ Lägg i `src/js/config.js`
2. **Ny utility-funktion?** ➜ Lägg i `src/js/utils.js`
3. **Storage logic?** ➜ Uppdatera `src/js/storage.js`
4. **API-ändring?** ➜ Ändra `src/js/api.js`
5. **Ny UI-handling?** ➜ Lägg i `src/js/script.js`

### Naming Conventions

- **Functions**: camelCase + descriptive verb (e.g., `renderCurrentWeather`, `formatTemperature`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `WIND_UNITS`, `MAX_FAVORITES`)
- **Objects**: camelCase + noun (e.g., `appState`, `dom`)
- **Private functions**: Börja med underscore (e.g., `_buildWeatherUrl`)

### JSDoc Comments

All functions have JSDoc documentation:
```javascript
/**
 * Brief description of what the function does
 * @param {type} name - Parameter description
 * @returns {type} Return value description
 * @throws {Error} If error is thrown
 */
export function functionName(param) { ... }
```

### Code Organization

1. **Imports** - Längst upp
2. **State** - Global state eller config
3. **DOM References** - Cachade DOM-element
4. **Event Handlers** - Organiserade i logiska grupper
5. **Main Functions** - Datahämtning och rendering
6. **Utility Functions** - Hjälpfunktioner
7. **Export/Init** - Till sist

---

## 🧪 Testing & Debugging

### Console Logging
Config innehåller redan loggningsmeddelanden för:
- Page restoration (back-forward cache)
- Storage errors

### Error Handling
All error messages är centraliserade i `config.js` för enkel uppdatering.

### Modular Testing
Each module can be tested independently:
```javascript
import { formatTemperature } from './utils.js';
console.log(formatTemperature(20)); // "20.0 °C"
```

---

## 🚀 Underhål & Uppdateringar

### Lägga till ny Translation
1. Öppna `config.js`
2. Lägg till entry i `WEATHER_TRANSLATIONS`
```javascript
export const WEATHER_TRANSLATIONS = {
    // ... existing
    'new condition': 'Ny vädertyp'
};
```

### Lägga till ny City Alias
1. Öppna `config.js`
2. Lägg till entry i `CITY_ALIASES`
```javascript
export const CITY_ALIASES = {
    // ... existing
    linkoping: 'Linköping'
};
```

### Ändra API Key
1. Öppna `config.js`
2. Uppdatera `API_CONFIG.KEY`
```javascript
export const API_CONFIG = {
    KEY: 'din-nya-nyckel-här',
    // ...
};
```

### Ändra standard stad
1. Öppna `config.js`
2. Uppdatera `DEFAULT_CITY`
```javascript
export const DEFAULT_CITY = 'Göteborg'; // var 'Stockholm'
```

---

## 📊 Performance Tips

- **Lazy rendering**: `renderForecast*` funktioner bygger HTML med `.map().join()` istället för loop + innerHTML +=
- **DOM caching**: Alla DOM-element är cachade i `dom`-objektet
- **Efficient templates**: Använder template literals för HTML
- **Event delegation**: Favicon-lista använder event delegation istället för individual listeners

---

## 🔐 Security Notes

- API key är hårdkoddad men bör idealt sett vara en environment variabel
- URL-encoding med `encodeURIComponent()` för stadnamn
- HTML escaping görs av textContent/innerText (ej innerHTML för user data - men väderdata är från API så säker)

---

## 📱 Responsive Design

CSS använder:
- CSS Grid med `auto-fit` för automatic wrapping
- `clamp()` för fluid typography
- Media queries på 980px, 760px och 500px

Se `style.css` för detaljer.

---

## 🤝 Contributing

Följ dessa riktlinjer när du lägger till nya funktioner:

1. **Skapa små moduler** - Varje fil har ett ansvar
2. **Använd konstanter** - Passa genom config.js
3. **Dokumentera** - Skriv JSDoc comments
4. **Testa** - Testa i webbläsaren före commit
5. **Organisera kod** - Följ naming och struktur conventions

---

## 📚 Resurser

- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [MDN - Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [MDN - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN - ES6 Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
