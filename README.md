# Weather Finder

En modern väderapp med mörkt glassmorphism-tema, SVG-temperaturdiagram och animationer. Visar aktuellt väder, timprognos och 5-dagars prognos.

## Funktioner

- **Aktuellt väder** – Temperatur, väder, känns-som, vind, luftfuktighet, lufttryck, sikt, sol upp/ned
- **SVG temperaturdiagram** – Guldgul bezier-kurva likt Google Weather
- **Timprognos** – Anpassbar timperiod (3–12 timmar)
- **5-dagars prognos** – Daglig min/max och väderikon
- **Favoritstäder** – Spara och ladda snabbt via localStorage
- **Vindenheter** – Växla mellan m/s och km/h
- **Responsiv design** – Mobil, tablet och desktop
- **Dynamiskt tema** – Aurora-bakgrund ändras per vädertyp (Clear / Rain / Snow / Clouds)
- **Svenska texter** – Fullt lokaliserat UI och väderöversättningar

## Kom igång

ES6-moduler kräver en HTTP-server – öppna **inte** index.html direkt som fil.

```bash
python3 -m http.server 8000
```

Öppna sedan `http://localhost:8000` i webbläsaren.

## Projektstruktur

```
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

## Design

- **Typsnitt:** Inter (brödtext) + Plus Jakarta Sans (rubriker) via Google Fonts
- **Bakgrund:** Mörk djupblå aurora-gradient med animation
- **Paneler:** Glassmorphism med `backdrop-filter: blur` och halvtransparent border
- **CSS-variabler:** `--glass`, `--amber`, `--sky`, `--violet`, `--text-1/2/3`
- **Animationer:** `containerIn`, `panelIn`, `iconFloat`, `glowPulse`, `auroraShift`
- **Temperaturdiagram:** Inline SVG med smooth bezier-kurva i amber (#fbbf24)

## Tech Stack

- **HTML5** – Semantisk markup
- **CSS3** – Grid, Flexbox, CSS-variabler, `backdrop-filter`, `clamp()`
- **JavaScript ES6** – Moduler, async/await, destructuring
- **API** – OpenWeatherMap 2.5 (gratisnivå)

## Konfiguration

Alla inställningar finns i `src/js/config.js`:

```javascript
// Lägg till stadsalternativ
export const CITY_ALIASES = { göteborg: 'Gothenburg' };

// Lägg till väderöversättning
export const WEATHER_TRANSLATIONS = { 'light sleet': 'Lätt snöblandat regn' };

// Ändra standardstad
export const DEFAULT_CITY = 'Malmö';
```

## Felsökning

| Problem | Lösning |
|---|---|
| Appen laddar inte väder | Kontrollera API-nyckel i `config.js` och internetanslutning |
| CORS / modulfel i konsolen | Kör via HTTP-server, inte `file://` |
| Gamla stilar visas | Hårdrefresh: `Cmd+Shift+R` / `Ctrl+Shift+R` |
| Favoriter sparas inte | Kontrollera att localStorage är aktiverat |
