/**
 * Utility functions for Weather Finder
 * Handles formatting, normalization, and data transformation
 */

import {
    CITY_ALIASES,
    WEATHER_TRANSLATIONS,
    WEATHER_CONDITIONS,
    WIND_UNITS,
    TIME_FORMAT,
    DATE_FORMAT
} from './config.js';

/**
 * Capitalize the first letter of a string
 * @param {string} text - Text to capitalize
 * @returns {string} Capitalized text
 */
export function capitalizeFirstLetter(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Format temperature to Swedish format with Celsius
 * @param {number} celsiusTemp - Temperature in Celsius
 * @returns {string} Formatted temperature (e.g., "15.2 °C")
 */
export function formatTemperature(celsiusTemp) {
    return `${celsiusTemp.toFixed(1)} °C`;
}

/**
 * Format wind speed based on current unit setting
 * @param {number} msValue - Wind speed in m/s
 * @param {string} unit - Current unit ('ms' or 'kmh')
 * @returns {string} Formatted wind speed
 */
export function formatWind(msValue, unit) {
    if (unit === WIND_UNITS.KMH) {
        return `${(msValue * 3.6).toFixed(1)} km/h`;
    }
    return `${msValue.toFixed(1)} m/s`;
}

/**
 * Format Unix timestamp to Swedish time format
 * @param {number} unixSeconds - Unix timestamp in seconds
 * @returns {string} Formatted time (e.g., "14:30")
 */
export function formatTime(unixSeconds) {
    return new Date(unixSeconds * 1000).toLocaleTimeString(
        TIME_FORMAT.LOCALE,
        TIME_FORMAT.OPTIONS
    );
}

/**
 * Format Unix timestamp to Swedish date format
 * @param {number} unixSeconds - Unix timestamp in seconds
 * @returns {string} Formatted date (e.g., "Mån")
 */
export function formatDate(unixSeconds) {
    return new Date(unixSeconds * 1000).toLocaleDateString(
        DATE_FORMAT.LOCALE,
        DATE_FORMAT.OPTIONS
    );
}

/**
 * Format visibility from meters to kilometers
 * @param {number} visibilityMeters - Visibility in meters
 * @returns {string} Formatted visibility (e.g., "10.0 km")
 */
export function formatVisibility(visibilityMeters) {
    return `${(visibilityMeters / 1000).toFixed(1)} km`;
}

/**
 * Resolve city alias to proper city name
 * Handles common misspellings and variations
 * @param {string} city - User input city name
 * @returns {string} Resolved city name
 */
export function resolveCityAlias(city) {
    const normalized = city.trim().toLowerCase();
    return CITY_ALIASES[normalized] || city.trim();
}

/**
 * Normalize city name for storage and comparison
 * Capitalizes each word and applies alias resolution
 * @param {string} city - Raw city name
 * @returns {string} Normalized city name
 */
export function normalizeCityName(city) {
    return resolveCityAlias(
        city
            .trim()
            .split(/\s+/)
            .map(word => capitalizeFirstLetter(word.toLowerCase()))
            .join(' ')
    );
}

/**
 * Translate weather description from OpenWeatherMap to Swedish
 * Falls back to original description if translation not found
 * @param {string} description - English weather description
 * @returns {string} Swedish weather description
 */
export function translateWeatherDescription(description) {
    const normalized = description.toLowerCase();
    return WEATHER_TRANSLATIONS[normalized] || capitalizeFirstLetter(description);
}

/**
 * Normalize weather main condition to internal category
 * Groups similar weather types for consistent theming
 * @param {string} main - OpenWeatherMap weather main condition
 * @returns {string} Normalized weather condition (clear/clouds/rain/snow)
 */
export function normalizeWeatherMain(main) {
    const normalized = String(main || '').toLowerCase();

    if (normalized === WEATHER_CONDITIONS.CLEAR) {
        return WEATHER_CONDITIONS.CLEAR;
    }

    if (normalized === WEATHER_CONDITIONS.CLOUDS) {
        return WEATHER_CONDITIONS.CLOUDS;
    }

    if (['rain', 'drizzle', 'thunderstorm'].includes(normalized)) {
        return WEATHER_CONDITIONS.RAIN;
    }

    if (normalized === WEATHER_CONDITIONS.SNOW) {
        return WEATHER_CONDITIONS.SNOW;
    }

    return WEATHER_CONDITIONS.CLOUDS;
}

/**
 * Group forecast entries by date
 * Useful for creating daily forecasts from hourly data
 * @param {Array} forecastList - List of 3-hourly forecast entries
 * @returns {Map} Grouped entries with date as key
 */
export function groupForecastByDay(forecastList) {
    const groupedByDay = new Map();

    forecastList.forEach((entry) => {
        const date = new Date(entry.dt * 1000);
        const dayKey = date.toISOString().slice(0, 10);

        if (!groupedByDay.has(dayKey)) {
            groupedByDay.set(dayKey, []);
        }

        groupedByDay.get(dayKey).push(entry);
    });

    return groupedByDay;
}

/**
 * Get min and max temperatures from a list of forecast entries
 * @param {Array} entries - Forecast entries
 * @returns {Object} Object with min and max temperature
 */
export function getTemperatureRange(entries) {
    const temps = entries.map(entry => entry.main.temp);
    return {
        min: Math.min(...temps),
        max: Math.max(...temps)
    };
}

/**
 * Get representative forecast entry from a list
 * Selects the middle entry for most representative forecast
 * @param {Array} entries - Forecast entries
 * @returns {Object} Representative forecast entry
 */
export function getRepresentativeForecast(entries) {
    return entries[Math.floor(entries.length / 2)];
}
