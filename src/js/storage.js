/**
 * Local storage management for Weather Finder
 * Handles favorite cities persistence with error handling
 */

import { STORAGE_KEYS, MAX_FAVORITES, ERROR_MESSAGES } from './config.js';

/**
 * Get all favorite cities from localStorage
 * @returns {Array} Array of favorite city names, empty array if error
 */
export function getFavoriteCities() {
    try {
        const value = localStorage.getItem(STORAGE_KEYS.FAVORITES);

        if (!value) {
            return [];
        }

        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error(ERROR_MESSAGES.STORAGE_ERROR, error);
        return [];
    }
}

/**
 * Save favorite cities to localStorage
 * @param {Array} cities - Array of city names to save
 */
export function setFavoriteCities(cities) {
    try {
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(cities));
    } catch (error) {
        console.error('Could not save favorites:', error);
    }
}

/**
 * Add a city to favorites list
 * Prevents duplicates and maintains maximum limit
 * @param {string} city - City name to add
 */
export function addFavoriteCity(city) {
    if (!city) {
        return;
    }

    const favorites = getFavoriteCities();

    if (favorites.includes(city)) {
        return;
    }

    const updated = [city, ...favorites].slice(0, MAX_FAVORITES);
    setFavoriteCities(updated);
}

/**
 * Remove a city from favorites list
 * @param {string} city - City name to remove
 */
export function removeFavoriteCity(city) {
    if (!city) {
        return;
    }

    const favorites = getFavoriteCities();
    const updated = favorites.filter((favorite) => favorite !== city);
    setFavoriteCities(updated);
}

/**
 * Check if a city is in favorites
 * @param {string} city - City name to check
 * @returns {boolean} True if city is favorited
 */
export function isFavorited(city) {
    const favorites = getFavoriteCities();
    return favorites.includes(city);
}

/**
 * Clear all favorites
 */
export function clearFavorites() {
    setFavoriteCities([]);
}
