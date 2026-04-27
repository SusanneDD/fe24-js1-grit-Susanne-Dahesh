/**
 * Weather Finder - Main Application Module
 * Orchestrates UI, data fetching, and user interactions
 */

import { fetchWeatherData, fetchForecastData } from './api.js';
import {
    capitalizeFirstLetter,
    formatTemperature,
    formatWind as formatWindSpeed,
    formatTime,
    formatDate,
    formatVisibility,
    resolveCityAlias,
    normalizeCityName,
    translateWeatherDescription,
    normalizeWeatherMain,
    groupForecastByDay,
    getTemperatureRange,
    getRepresentativeForecast
} from './utils.js';
import {
    getFavoriteCities,
    addFavoriteCity,
    removeFavoriteCity
} from './storage.js';
import {
    DEFAULT_CITY,
    WIND_UNITS,
    UI_LABELS,
    ERROR_MESSAGES,
    METRIC_LABELS
} from './config.js';

/**
 * Application state manager
 * Centralizes all mutable state
 */
const appState = {
    currentWindUnit: WIND_UNITS.MS,
    latestWeatherData: null,
    latestForecastData: null
};

/**
 * DOM element references
 * Cached for performance
 */
const dom = {
    weatherForm: document.getElementById('weather-form'),
    searchButton: document.getElementById('searchButton'),
    cityInput: document.getElementById('city-input'),
    hoursSelect: document.getElementById('hours-select'),
    weatherContainer: document.getElementById('weather-result'),
    loader: document.getElementById('loader'),
    errorMessage: document.getElementById('error-message'),
    quickCityButtons: document.querySelectorAll('.quick-city'),
    windToggle: document.getElementById('wind-toggle'),
    saveFavoriteButton: document.getElementById('save-favorite'),
    favoritesList: document.getElementById('favorites-list')
};

// ============ EVENT LISTENERS ============

/**
 * Form submission handler
 */
dom.weatherForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const city = resolveCityAlias(dom.cityInput.value.trim());

    if (!city) {
        displayError(ERROR_MESSAGES.NO_CITY_INPUT);
        return;
    }

    await fetchAndRenderWeather(city);
});

/**
 * Search button handler
 */
dom.searchButton.addEventListener('click', (event) => {
    event.preventDefault();
    dom.weatherForm.requestSubmit();
});

/**
 * Quick city buttons click handler
 */
dom.quickCityButtons.forEach((button) => {
    button.addEventListener('click', async () => {
        const city = resolveCityAlias(button.dataset.city || '');
        dom.cityInput.value = city;
        await fetchAndRenderWeather(city);
    });
});

/**
 * Wind unit toggle handler
 */
dom.windToggle.addEventListener('click', () => {
    appState.currentWindUnit = appState.currentWindUnit === WIND_UNITS.MS 
        ? WIND_UNITS.KMH 
        : WIND_UNITS.MS;
    updateUnitButton();
    rerenderWeather();
});

/**
 * Forecast hours select change handler
 */
dom.hoursSelect.addEventListener('change', () => {
    rerenderWeather();
});

/**
 * Save favorite button handler
 */
dom.saveFavoriteButton.addEventListener('click', () => {
    const sourceCity = appState.latestWeatherData?.name || resolveCityAlias(dom.cityInput.value.trim());

    if (!sourceCity) {
        displayError(ERROR_MESSAGES.NO_CITY_FOR_FAVORITE);
        return;
    }

    addFavoriteCity(normalizeCityName(sourceCity));
    renderFavoriteCities();
});

/**
 * Favorites list event delegation handler
 */
dom.favoritesList.addEventListener('click', async (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
        return;
    }

    if (target.classList.contains('favorite-remove')) {
        const city = target.dataset.city;
        removeFavoriteCity(city);
        renderFavoriteCities();
        return;
    }

    if (target.classList.contains('favorite-open')) {
        const city = target.dataset.city;
        if (city) {
            dom.cityInput.value = city;
            await fetchAndRenderWeather(city);
        }
    }
});

/**
 * Page visibility handler for cache restoration
 */
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        console.log(UI_LABELS.PAGE_RESTORED);
    }
});

// ============ INITIALIZATION ============

/**
 * Initialize application on page load
 */
function initializeApp() {
    updateUnitButton();
    renderFavoriteCities();
    fetchAndRenderWeather(DEFAULT_CITY);
}

// ============ MAIN DATA FUNCTIONS ============

/**
 * Fetch weather and forecast data for a city
 * @param {string} city - City name to fetch weather for
 */
async function fetchAndRenderWeather(city) {
    showLoader();

    try {
        const weatherData = await fetchWeatherData(city);
        const forecastData = await fetchForecastData(city);

        appState.latestWeatherData = weatherData;
        appState.latestForecastData = forecastData;

        rerenderWeather();
        updateBackground(weatherData.weather[0].main);
    } catch (error) {
        displayError(error.message);
    } finally {
        hideLoader();
    }
}

/**
 * Render all weather display sections
 */
function rerenderWeather() {
    if (!appState.latestWeatherData || !appState.latestForecastData) {
        return;
    }

    const selectedHours = parseInt(dom.hoursSelect.value, 10);
    renderCurrentWeather(appState.latestWeatherData);
    renderQuickForecast(appState.latestForecastData, selectedHours);
    renderTimelineForecast(appState.latestForecastData);
    renderDailyForecast(appState.latestForecastData);
}

/**
 * Render current weather section with all metrics
 * @param {Object} data - Current weather data from API
 */
function renderCurrentWeather(data) {
    const iconURL = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    const sunrise = formatTime(data.sys.sunrise);
    const sunset = formatTime(data.sys.sunset);
    const weatherThemeClass = `weather-theme-${normalizeWeatherMain(data.weather[0].main)}`;
    const translatedDescription = translateWeatherDescription(data.weather[0].description);
    const updatedAt = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });

    const metricsHTML = `
        <div class="metric-card">
            <p class="metric-label">${METRIC_LABELS.WIND.label}</p>
            <p class="metric-value">${formatWindSpeed(data.wind.speed, appState.currentWindUnit)}</p>
        </div>
        <div class="metric-card">
            <p class="metric-label">${METRIC_LABELS.HUMIDITY.label}</p>
            <p class="metric-value">${data.main.humidity}%</p>
        </div>
        <div class="metric-card">
            <p class="metric-label">${METRIC_LABELS.PRESSURE.label}</p>
            <p class="metric-value">${data.main.pressure} hPa</p>
        </div>
        <div class="metric-card">
            <p class="metric-label">${METRIC_LABELS.VISIBILITY.label}</p>
            <p class="metric-value">${formatVisibility(data.visibility)}</p>
        </div>
        <div class="metric-card">
            <p class="metric-label">${METRIC_LABELS.SUNRISE.label}</p>
            <p class="metric-value">${sunrise}</p>
        </div>
        <div class="metric-card">
            <p class="metric-label">${METRIC_LABELS.SUNSET.label}</p>
            <p class="metric-value">${sunset}</p>
        </div>
    `;

    dom.weatherContainer.innerHTML = `
        <article class="weather-dashboard ${weatherThemeClass}">
            <div class="dash-top">
                <div>
                    <h2 class="location-name">${data.name}, ${data.sys.country}</h2>
                    <p class="updated-at">Uppdaterad ${updatedAt}</p>
                </div>
                <p class="condition-pill">${translatedDescription}</p>
            </div>

            <div class="now-section">
                <div class="now-main">
                    <img src="${iconURL}" alt="Väderikon för ${data.weather[0].description}">
                    <div>
                        <p class="temp">${formatTemperature(data.main.temp)}</p>
                        <p class="weather-desc">${translatedDescription}</p>
                        <p class="feels-like">Känns som ${formatTemperature(data.main.feels_like)}</p>
                    </div>
                </div>

                <div class="now-metrics">
                    ${metricsHTML}
                </div>
            </div>

            <section class="forecast-section">
                <h3>Vald period</h3>
                <div id="forecast-container"></div>
            </section>

            <section class="forecast-section">
                <h3>24 timmar</h3>
                <div id="timeline-container" class="timeline-track"></div>
            </section>

            <section class="forecast-section">
                <h3>5 dygn</h3>
                <div id="daily-forecast-container" class="daily-grid"></div>
            </section>
        </article>
    `;

    dom.weatherContainer.classList.remove('hidden');
    dom.errorMessage.classList.add('hidden');
}

/**
 * Render quick forecast for selected period
 * @param {Object} data - Forecast data from API
 * @param {number} hours - Number of hours to display
 */
function renderQuickForecast(data, hours) {
    const forecastContainer = document.getElementById('forecast-container');
    const itemsToShow = Math.ceil(hours / 3);
    const forecasts = data.list.slice(0, itemsToShow);

    forecastContainer.innerHTML = forecasts
        .map((forecast) => {
            const date = new Date(forecast.dt * 1000);
            const forecastHour = `${String(date.getHours()).padStart(2, '0')}:00`;
            const iconURL = `https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`;
            const description = translateWeatherDescription(forecast.weather[0].description);

            return `
                <div class="forecast-item">
                    <p class="forecast-time">${forecastHour}</p>
                    <img src="${iconURL}" alt="Väderikon för ${forecast.weather[0].description}">
                    <p class="forecast-temp">${formatTemperature(forecast.main.temp)}</p>
                    <p class="forecast-desc">${description}</p>
                    <p class="forecast-wind">Vind ${formatWindSpeed(forecast.wind.speed, appState.currentWindUnit)}</p>
                </div>
            `;
        })
        .join('');
}

/**
 * Render 24-hour timeline forecast as SVG temperature chart
 * @param {Object} data - Forecast data from API
 */
function renderTimelineForecast(data) {
    const timelineContainer = document.getElementById('timeline-container');

    if (!timelineContainer) {
        return;
    }

    const entries = data.list.slice(0, 8);
    const temps = entries.map(e => e.main.temp);
    const minT = Math.min(...temps) - 1;
    const maxT = Math.max(...temps) + 1;
    const range = (maxT - minT) || 1;

    const W = 800, H = 120;
    const padX = 55, padTop = 38, padBot = 10;
    const chartH = H - padTop - padBot;
    const n = entries.length;

    const getX = (i) => padX + (i / (n - 1)) * (W - padX * 2);
    const getY = (t) => padTop + (1 - (t - minT) / range) * chartH;

    const pts = temps.map((t, i) => ({ x: getX(i), y: getY(t), t }));

    const curvePath = pts.reduce((acc, p, i) => {
        if (i === 0) return `M${p.x},${p.y}`;
        const prev = pts[i - 1];
        const cpx = (prev.x + p.x) / 2;
        return `${acc} C${cpx},${prev.y} ${cpx},${p.y} ${p.x},${p.y}`;
    }, '');

    const areaPath = `${curvePath} L${pts[n - 1].x},${H} L${pts[0].x},${H} Z`;

    const dotsHTML = pts.map(p => `
        <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="16" font-weight="700"
              font-family="Inter,sans-serif" fill="rgba(255,255,255,0.9)">${p.t.toFixed(0)}°</text>
        <circle cx="${p.x}" cy="${p.y}" r="5" fill="#fbbf24" stroke="rgba(255,255,255,0.3)" stroke-width="2.5"/>
    `).join('');

    const hoursHTML = entries.map(e => {
        const d = new Date(e.dt * 1000);
        return `<span>${String(d.getHours()).padStart(2, '0')}:00</span>`;
    }).join('');

    timelineContainer.innerHTML = `
        <div class="chart-wrap">
            <svg viewBox="0 0 ${W} ${H}" class="temp-chart" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.30"/>
                        <stop offset="100%" stop-color="#fbbf24" stop-opacity="0.02"/>
                    </linearGradient>
                </defs>
                <path d="${areaPath}" fill="url(#areaGrad)"/>
                <path d="${curvePath}" fill="none" stroke="#fbbf24" stroke-width="2.5"
                      stroke-linecap="round" stroke-linejoin="round"/>
                ${dotsHTML}
            </svg>
            <div class="chart-hours">${hoursHTML}</div>
        </div>
    `;
}

/**
 * Render 5-day daily forecast
 * @param {Object} data - Forecast data from API
 */
function renderDailyForecast(data) {
    const dailyContainer = document.getElementById('daily-forecast-container');

    if (!dailyContainer) {
        return;
    }

    const groupedByDay = groupForecastByDay(data.list);
    const dailyEntries = Array.from(groupedByDay.values()).slice(0, 5);

    dailyContainer.innerHTML = dailyEntries
        .map((entries) => {
            const representative = getRepresentativeForecast(entries);
            const tempRange = getTemperatureRange(entries);
            const dayLabel = formatDate(representative.dt);
            const iconURL = `https://openweathermap.org/img/wn/${representative.weather[0].icon}@2x.png`;
            const description = translateWeatherDescription(representative.weather[0].description);

            return `
                <article class="daily-item">
                    <p class="daily-day">${capitalizeFirstLetter(dayLabel)}</p>
                    <img src="${iconURL}" alt="Väderikon för ${representative.weather[0].description}">
                    <p class="daily-range">${formatTemperature(tempRange.min)} / ${formatTemperature(tempRange.max)}</p>
                    <p class="daily-desc">${description}</p>
                </article>
            `;
        })
        .join('');
}

/**
 * Update body background based on weather condition
 * @param {string} weatherCondition - Weather main condition
 */
function updateBackground(weatherCondition) {
    document.body.dataset.weather = weatherCondition;
}

// ============ UI STATE FUNCTIONS ============

/**
 * Display error message to user
 * @param {string} message - Error message to display
 */
function displayError(message) {
    dom.errorMessage.textContent = message;
    dom.errorMessage.classList.remove('hidden');
    dom.weatherContainer.classList.add('hidden');
}

/**
 * Show loading spinner
 */
function showLoader() {
    dom.loader.classList.remove('hidden');
    dom.weatherContainer.classList.add('hidden');
    dom.errorMessage.classList.add('hidden');
}

/**
 * Hide loading spinner
 */
function hideLoader() {
    dom.loader.classList.add('hidden');
}

/**
 * Update wind unit button text
 */
function updateUnitButton() {
    const label = appState.currentWindUnit === WIND_UNITS.MS 
        ? UI_LABELS.WIND_UNIT_MS 
        : UI_LABELS.WIND_UNIT_KMH;
    dom.windToggle.textContent = label;
}

/**
 * Render user's favorite cities
 */
function renderFavoriteCities() {
    const favorites = getFavoriteCities();

    if (favorites.length === 0) {
        dom.favoritesList.innerHTML = `<p class="empty-favorites">${UI_LABELS.FAVORITES_EMPTY}</p>`;
        return;
    }

    dom.favoritesList.innerHTML = favorites
        .map(
            (city) => `
                <div class="favorite-chip">
                    <button type="button" class="favorite-open" data-city="${city}">${city}</button>
                    <button type="button" class="favorite-remove" data-city="${city}" aria-label="Ta bort ${city}">x</button>
                </div>
            `
        )
        .join('');
}

// ============ START APP ============
initializeApp();
