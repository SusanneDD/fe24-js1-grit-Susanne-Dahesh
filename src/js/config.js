/**
 * Configuration and constants for Weather Finder application
 * Central place for all app settings, translations, and aliases
 */

// Storage keys
export const STORAGE_KEYS = {
    FAVORITES: 'weather-favorites'
};

// API Configuration
export const API_CONFIG = {
    KEY: 'fa21b7486125bb7443047d0f48b81942',
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    UNITS: 'metric',
    LANGUAGE: 'sv'
};

// Default city on app load
export const DEFAULT_CITY = 'Stockholm';

// Maximum favorites allowed
export const MAX_FAVORITES = 8;

// Wind units
export const WIND_UNITS = {
    MS: 'ms',
    KMH: 'kmh'
};

// Weather condition mapping (API response to internal class names)
export const WEATHER_CONDITIONS = {
    CLEAR: 'clear',
    CLOUDS: 'clouds',
    RAIN: 'rain',
    SNOW: 'snow'
};

/**
 * Swedish city aliases for common misspellings and variations
 * Maps lowercase user input to proper city names
 */
export const CITY_ALIASES = {
    goteborg: 'Göteborg',
    göteborg: 'Göteborg',
    malmo: 'Malmö',
    malmö: 'Malmö',
    linkoping: 'Linköping',
    jonkoping: 'Jönköping',
    vasteras: 'Västerås',
    orebro: 'Örebro'
};

/**
 * Finnish and Swedish weather descriptions translation dictionary
 * Maps OpenWeatherMap descriptions to Swedish translations
 */
export const WEATHER_TRANSLATIONS = {
    'clear sky': 'Klar himmel',
    'few clouds': 'Lite moln',
    'scattered clouds': 'Spridda moln',
    'broken clouds': 'Molnigt',
    'overcast clouds': 'Mulet',
    'light rain': 'Latt regn',
    'moderate rain': 'Mattligt regn',
    'heavy intensity rain': 'Kraftigt regn',
    'shower rain': 'Skurar',
    'light intensity shower rain': 'Latt regnskur',
    'heavy intensity shower rain': 'Kraftig regnskur',
    'ragged shower rain': 'Ojama regnskurar',
    'thunderstorm with rain': 'Aska med regn',
    'thunderstorm with light rain': 'Aska med latt regn',
    'thunderstorm with heavy rain': 'Aska med kraftigt regn',
    'light snow': 'Latt snofall',
    'heavy snow': 'Kraftigt snofall',
    'sleet': 'Snoblandat regn',
    'haze': 'Dis',
    'fog': 'Dimma',
    'rain': 'Regn',
    'thunderstorm': 'Aska',
    'snow': 'Sno',
    'mist': 'Dimma'
};

/**
 * Error messages in Swedish
 */
export const ERROR_MESSAGES = {
    CITY_NOT_FOUND: 'Kunde inte hitta staden. Försök igen.',
    FORECAST_ERROR: 'Kunde inte hämta prognosen just nu.',
    NO_CITY_INPUT: 'Ange en stad.',
    NO_CITY_FOR_FAVORITE: 'Sök på en stad innan du sparar en favorit.',
    STORAGE_ERROR: 'Kunde inte läsa sparade favoriter.'
};

/**
 * UI Labels in Swedish
 */
export const UI_LABELS = {
    FAVORITES_EMPTY: 'Inga sparade favoriter än.',
    WIND_UNIT_MS: 'Vind: m/s',
    WIND_UNIT_KMH: 'Vind: km/h',
    PAGE_RESTORED: 'Page restored from back-forward cache.'
};

/**
 * Forecast time units configuration
 */
export const FORECAST_CONFIG = {
    ITEMS_PER_3_HOURS: 8, // 24 hours / 3 = 8 items
    DAILY_FORECAST_DAYS: 5,
    MAX_FAVORITES_DISPLAY: 8
};

/**
 * Metric labels for weather display
 */
export const METRIC_LABELS = {
    WIND: { label: 'Vind', key: 'wind' },
    HUMIDITY: { label: 'Fuktighet', key: 'humidity' },
    PRESSURE: { label: 'Lufttryck', key: 'pressure' },
    VISIBILITY: { label: 'Sikt', key: 'visibility' },
    SUNRISE: { label: 'Sol upp', key: 'sunrise' },
    SUNSET: { label: 'Sol ner', key: 'sunset' }
};

/**
 * Format for time display
 */
export const TIME_FORMAT = {
    LOCALE: 'sv-SE',
    OPTIONS: {
        hour: '2-digit',
        minute: '2-digit'
    }
};

/**
 * Format for date display (short weekday)
 */
export const DATE_FORMAT = {
    LOCALE: 'sv-SE',
    OPTIONS: {
        weekday: 'short'
    }
};
