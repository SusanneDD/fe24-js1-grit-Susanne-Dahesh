/**
 * OpenWeatherMap API integration for Weather Finder
 * Handles all API requests for weather and forecast data
 */

import { API_CONFIG, ERROR_MESSAGES } from './config.js';

/**
 * Construct OpenWeatherMap API URL
 * @param {string} endpoint - API endpoint (weather, forecast, etc)
 * @param {string} city - City name to fetch weather for
 * @returns {string} Complete API URL
 */
function buildWeatherUrl(endpoint, city) {
    const baseUrl = `${API_CONFIG.BASE_URL}/${endpoint}`;
    const params = new URLSearchParams({
        q: city,
        units: API_CONFIG.UNITS,
        lang: API_CONFIG.LANGUAGE,
        appid: API_CONFIG.KEY
    });
    return `${baseUrl}?${params.toString()}`;
}

/**
 * Fetch current weather data for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} Weather data object
 * @throws {Error} If city not found or API fails
 */
export async function fetchWeatherData(city) {
    const url = buildWeatherUrl('weather', city);
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(ERROR_MESSAGES.CITY_NOT_FOUND);
        }
        
        return await response.json();
    } catch (error) {
        throw new Error(error.message || ERROR_MESSAGES.CITY_NOT_FOUND);
    }
}

/**
 * Fetch 5-day forecast data for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} Forecast data object with hourly entries
 * @throws {Error} If forecast cannot be retrieved
 */
export async function fetchForecastData(city) {
    const url = buildWeatherUrl('forecast', city);
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(ERROR_MESSAGES.FORECAST_ERROR);
        }
        
        return await response.json();
    } catch (error) {
        throw new Error(error.message || ERROR_MESSAGES.FORECAST_ERROR);
    }
}
