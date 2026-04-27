# Weather Finder – Kodstruktur och Underhåll

## Projektstruktur

```
weather-finder/
├── index.html
├── src/
│   ├── css/
│   │   └── style.css       # Glassmorphism-tema, animationer, SVG-diagram-stilar
│   └── js/
│       ├── script.js       # Huvudapplikation och renderingsfunktioner
│       ├── api.js          # OpenWeatherMap API-integration
│       ├── config.js       # Centraliserad konfiguration och konstanter
│       ├── utils.js        # Hjälpfunktioner (format, översättning)
│       └── storage.js      # localStorage-hantering
├── MAINTENANCE.md
└── README.md
```

---

## Moduler

### script.js – Huvudapplikation
Ansvar: UI-orkestrering, event listeners, dataflöde och rendering

Nyckelsektioner:
1. Imports och konfiguration
2. State management – `appState`
3. DOM-referenscache – `dom`
4. Event listeners
5. `initializeApp()`
6. `fetchAndRenderWeather(city)` – asynkron huvudfunktion
7. Renderfunktioner – `renderCurrentWeather`, `renderQuickForecast`, `renderTimelineForecast`, `renderDailyForecast`
8. UI-hjälpfunktioner – `displayError`, `showLoader`, `renderFavorites`

SVG-temperaturdiagram (`renderTimelineForecast`):
Genererar ett inline SVG med smooth bezier-kurva (amber #fbbf24), area-fill och punktmarkeringar för 8 timmar.

---

### config.js – Centraliserad konfiguration
Ansvar: Alla konstanter, inställningar och översättningar

- `STORAGE_KEYS` – localStorage-nycklar
- `API_CONFIG` – API-inställningar och nyckel
- `CITY_ALIASES` – Stadsnamnsalternativ
- `WEATHER_TRANSLATIONS` – Väderöversättningar till svenska
- `ERROR_MESSAGES` – Felmeddelanden på svenska
- `UI_LABELS` – UI-textetiketter
- `METRIC_LABELS` – Vädermätvärden

---

### utils.js – Hjälpfunktioner
Ansvar: Dataformatering, normalisering och transformation

| Funktion | Beskrivning |
|---|---|
| `capitalizeFirstLetter(text)` | Versal på första bokstav |
| `formatTemperature(celsius)` | Formatera temp med grC |
| `formatWind(msValue, unit)` | Omvandla vind mellan m/s och km/h |
| `formatTime(unixSeconds)` | Unix-tid till HH:MM |
| `formatDate(unixSeconds)` | Unix-tid till datumtext |
| `formatVisibility(meters)` | Meter till km |
| `resolveCityAlias(city)` | Hantera stavningsalternativ |
| `normalizeCityName(city)` | Normalisera stadsnamn |
| `translateWeatherDescription(desc)` | Översätt väderbeskrivning |
| `normalizeWeatherMain(main)` | Gruppera vädertyper |
| `groupForecastByDay(list)` | Gruppera prognos per dag |
| `getTemperatureRange(entries)` | Min/max-temperatur |
| `getRepresentativeForecast(entries)` | Välj mittre prognosentry |

---

### storage.js – localStorage-hantering
Ansvar: Favoritstadens persistens

| Funktion | Beskrivning |
|---|---|
| `getFavoriteCities()` | Hämta favoriter |
| `setFavoriteCities(cities)` | Spara favoriter |
| `addFavoriteCity(city)` | Lägg till favorit |
| `removeFavoriteCity(city)` | Ta bort favorit |
| `isFavorited(city)` | Kontrollera om favorit |
| `clearFavorites()` | Rensa alla favoriter |

---

### api.js – API-integration
Ansvar: OpenWeatherMap API-anrop

| Funktion | Beskrivning |
|---|---|
| `fetchWeatherData(city)` | Hämta aktuellt väder |
| `fetchForecastData(city)` | Hämta 5-dagars prognos |

OBS: `URLSearchParams` hanterar URL-encoding automatiskt – använd inte `encodeURIComponent()` manuellt.

---

## Dataflöde

```
Användarinteraktion (click / submit / change)
         |
Event Listener  (script.js)
         |
fetchAndRenderWeather(city)
         |
fetchWeatherData + fetchForecastData  (api.js)
         |
Uppdatera appState
         |
rerenderWeather()
         |
render*() – renderCurrentWeather, renderQuickForecast,
            renderTimelineForecast (SVG), renderDailyForecast
         |
DOM uppdaterat
```

---

## Design och CSS

- **Typsnitt:** Inter (brödtext) + Plus Jakarta Sans (rubriker) via Google Fonts
- **Bakgrund:** Mörk djupblå radial-gradient med aurora-animation (`auroraShift`)
- **Paneler:** `backdrop-filter: blur(10–24px)` + halvtransparent border
- **CSS-variabler:** `--glass`, `--amber` (#fbbf24), `--sky` (#38bdf8), `--violet` (#a78bfa)
- **Väderspecifika teman:** `body[data-weather='Clear/Rain/Snow/Clouds']`
- **Diagram:** `.chart-wrap` > `.temp-chart` (SVG) + `.chart-hours`

---

## Lägg till ny funktionalitet

1. Ny konstant → `src/js/config.js`
2. Ny hjälpfunktion → `src/js/utils.js`
3. Ny storage-logik → `src/js/storage.js`
4. API-ändring → `src/js/api.js`
5. Ny UI-hantering → `src/js/script.js`

Namngivning:
- Funktioner: camelCase + beskrivande verb, t.ex. `renderCurrentWeather`
- Konstanter: UPPER_SNAKE_CASE, t.ex. `WIND_UNITS`
- Objekt: camelCase + substantiv, t.ex. `appState`, `dom`

---

## Köra lokalt

```bash
# ES6-moduler fungerar inte via file://
python3 -m http.server 8000
# Öppna http://localhost:8000
```

## Felsökning

| Problem | Lösning |
|---|---|
| Modulfel / CORS i konsolen | Kör via HTTP-server |
| API returnerar 401 | Kontrollera API-nyckel i config.js |
| Diagram visas inte | Kontrollera att prognosdata har minst 2 entries |
| Gamla stilar | Hårdrefresh Cmd+Shift+R |
