const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

const GEO_CACHE_KEY = 'weathernow_geo_cache_v1';
const WEATHER_CACHE_KEY = 'weathernow_data_cache_v1';

const GEO_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const WEATHER_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const FETCH_TIMEOUT_MS = 10000;
const MAX_GEO_CACHE_ENTRIES = 50;
const MAX_WEATHER_CACHE_ENTRIES = 30;

const geoMemoryCache = loadStorageCache(getSafeStorage('localStorage'), GEO_CACHE_KEY);
const weatherMemoryCache = loadStorageCache(getSafeStorage('sessionStorage'), WEATHER_CACHE_KEY);

const inFlightGeocoding = new Map();
const inFlightWeather = new Map();

function getSafeStorage(type) {
  try {
    return typeof window !== 'undefined' ? window[type] : null;
  } catch {
    return null;
  }
}

function loadStorageCache(storage, key) {
  const map = new Map();
  if (!storage) return map;

  try {
    const raw = storage.getItem(key);
    if (!raw) return map;

    const parsed = JSON.parse(raw);
    const now = Date.now();
    if (parsed && typeof parsed === 'object') {
      for (const [entryKey, entry] of Object.entries(parsed)) {
        if (entry && typeof entry.expiresAt === 'number' && entry.expiresAt > now) {
          map.set(entryKey, entry);
        }
      }
    }
  } catch {
    // Ignore corrupted storage entries
  }

  return map;
}

function saveStorageCache(storage, key, map, maxEntries) {
  const now = Date.now();
  for (const [entryKey, entry] of map.entries()) {
    if (!entry || entry.expiresAt <= now) {
      map.delete(entryKey);
    }
  }

  while (map.size > maxEntries) {
    const oldestKey = map.keys().next().value;
    map.delete(oldestKey);
  }

  if (!storage) return;

  try {
    storage.setItem(key, JSON.stringify(Object.fromEntries(map)));
  } catch {
    // Ignore storage quota / privacy errors
  }
}

function getCacheEntry(map, key) {
  const entry = map.get(key);
  if (!entry) return null;

  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return null;
  }

  // Refresh insertion order for simple LRU eviction
  map.delete(key);
  map.set(key, entry);
  return entry.data;
}

function setCacheEntry(map, key, data, ttlMs, storage, storageKey, maxEntries) {
  map.delete(key);
  map.set(key, { data, expiresAt: Date.now() + ttlMs });
  saveStorageCache(storage, storageKey, map, maxEntries);
}

function normalizeCityKey(city) {
  return city.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getCoordinateKey(location) {
  return `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  let response;

  try {
    response = await fetch(url, { signal: controller.signal });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.', { cause: err });
    }
    throw new Error('Network error. Please check your internet connection and try again.', { cause: err });
  } finally {
    clearTimeout(timeoutId);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Response body is not valid JSON
  }

  if (!response.ok) {
    const apiMessage = data?.reason ? ` (${data.reason})` : '';
    throw new Error(`Unable to fetch weather data right now${apiMessage}.`);
  }

  return data;
}

async function getCityCoordinates(city) {
  const cleanCity = city.trim();
  if (!cleanCity) {
    throw new Error('Please enter a city name.');
  }

  const cityKey = normalizeCityKey(cleanCity);
  const cachedLocation = getCacheEntry(geoMemoryCache, cityKey);
  if (cachedLocation) {
    return cachedLocation;
  }

  if (inFlightGeocoding.has(cityKey)) {
    return inFlightGeocoding.get(cityKey);
  }

  const promise = (async () => {
    const url = `${GEOCODING_URL}?name=${encodeURIComponent(cleanCity)}&count=1&language=en&format=json`;
    const data = await fetchJson(url);

    if (!data?.results || data.results.length === 0) {
      throw new Error('City not found. Please check the spelling and try again.');
    }

    const { latitude, longitude, name, country_code: countryCode } = data.results[0];
    const location = { latitude, longitude, name, country_code: countryCode || '' };
    const localStorageRef = getSafeStorage('localStorage');

    setCacheEntry(
      geoMemoryCache,
      cityKey,
      location,
      GEO_CACHE_TTL_MS,
      localStorageRef,
      GEO_CACHE_KEY,
      MAX_GEO_CACHE_ENTRIES
    );

    const canonicalKey = normalizeCityKey(name);
    if (canonicalKey && canonicalKey !== cityKey && !getCacheEntry(geoMemoryCache, canonicalKey)) {
      setCacheEntry(
        geoMemoryCache,
        canonicalKey,
        location,
        GEO_CACHE_TTL_MS,
        localStorageRef,
        GEO_CACHE_KEY,
        MAX_GEO_CACHE_ENTRIES
      );
    }

    return location;
  })();

  inFlightGeocoding.set(cityKey, promise);

  try {
    return await promise;
  } finally {
    if (inFlightGeocoding.get(cityKey) === promise) {
      inFlightGeocoding.delete(cityKey);
    }
  }
}

// Convert Open-Meteo WMO weather codes into readable labels and icon types
function getWeatherInfo(code, isDay = 1) {
  if (code === 0) {
    return {
      main: isDay ? 'Sunny' : 'Clear',
      description: 'Clear sky',
      icon: isDay ? 'clear-day' : 'clear-night',
    };
  }
  if (code === 1 || code === 2) {
    return {
      main: 'Partly Cloudy',
      description: code === 1 ? 'Mainly clear' : 'Partly cloudy',
      icon: isDay ? 'partly-cloudy-day' : 'partly-cloudy-night',
    };
  }
  if (code === 3) {
    return { main: 'Cloudy', description: 'Overcast clouds', icon: 'cloudy' };
  }
  if (code === 45 || code === 48) {
    return { main: 'Foggy', description: 'Fog and mist', icon: 'fog' };
  }
  if (code >= 51 && code <= 57) {
    return { main: 'Drizzle', description: 'Light drizzle', icon: 'drizzle' };
  }
  if (code >= 61 && code <= 67) {
    return { main: 'Rain', description: code >= 65 ? 'Heavy rain' : 'Rain showers', icon: 'rain' };
  }
  if (code >= 71 && code <= 77) {
    return { main: 'Snow', description: 'Snowfall', icon: 'snow' };
  }
  if (code >= 80 && code <= 82) {
    return { main: 'Showers', description: 'Passing rain showers', icon: 'rain' };
  }
  if (code === 85 || code === 86) {
    return { main: 'Snow Showers', description: 'Snow showers', icon: 'snow' };
  }
  if (code >= 95) {
    return { main: 'Thunderstorm', description: 'Thunderstorm', icon: 'thunder' };
  }

  return { main: 'Cloudy', description: 'Variable clouds', icon: 'cloudy' };
}

function buildWeatherBundle(location, data) {
  if (!data?.current || !data?.daily?.time || data.daily.time.length === 0) {
    throw new Error('Received unexpected weather data from the API.');
  }

  const { name, country_code: countryCode } = location;
  const weatherInfo = getWeatherInfo(data.current.weather_code, data.current.is_day);
  const timestamp = data.current.time
    ? Math.floor(new Date(data.current.time).getTime() / 1000)
    : Math.floor(Date.now() / 1000);

  const current = {
    name,
    sys: { country: countryCode || '' },
    dt: timestamp,
    main: {
      temp: data.current.temperature_2m,
      feels_like: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      pressure: Math.round(data.current.pressure_msl),
      temp_min: data.daily.temperature_2m_min[0],
      temp_max: data.daily.temperature_2m_max[0],
    },
    wind: {
      speed: data.current.wind_speed_10m,
    },
    weather: [
      {
        main: weatherInfo.main,
        description: weatherInfo.description,
        icon: weatherInfo.icon,
      },
    ],
  };

  const days = data.daily.time.slice(0, 5).map((dateKey, index) => {
    const info = getWeatherInfo(data.daily.weather_code[index], 1);
    return {
      date: dateKey,
      minTemp: Math.round(data.daily.temperature_2m_min[index]),
      maxTemp: Math.round(data.daily.temperature_2m_max[index]),
      condition: info.main,
      description: info.description,
      icon: info.icon,
    };
  });

  const forecast = {
    city: {
      name,
      country: countryCode || '',
    },
    days,
  };

  return { current, forecast };
}

function getCachedWeatherBundle(city) {
  const cityKey = normalizeCityKey(city);
  if (!cityKey) return null;

  const location = getCacheEntry(geoMemoryCache, cityKey);
  if (!location) return null;

  return getCacheEntry(weatherMemoryCache, getCoordinateKey(location));
}

// Fetch current weather and 5-day forecast in a single Open-Meteo request
async function getWeatherBundle(city, { forceRefresh = false } = {}) {
  const location = await getCityCoordinates(city);
  const coordKey = getCoordinateKey(location);

  if (!forceRefresh) {
    const cachedBundle = getCacheEntry(weatherMemoryCache, coordKey);
    if (cachedBundle) {
      return cachedBundle;
    }

    if (inFlightWeather.has(coordKey)) {
      return inFlightWeather.get(coordKey);
    }
  }

  const promise = (async () => {
    const url =
      `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}` +
      '&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,weather_code,wind_speed_10m,is_day' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
      '&wind_speed_unit=ms&timezone=auto&forecast_days=5';

    const data = await fetchJson(url);
    const bundle = buildWeatherBundle(location, data);

    setCacheEntry(
      weatherMemoryCache,
      coordKey,
      bundle,
      WEATHER_CACHE_TTL_MS,
      getSafeStorage('sessionStorage'),
      WEATHER_CACHE_KEY,
      MAX_WEATHER_CACHE_ENTRIES
    );

    return bundle;
  })();

  inFlightWeather.set(coordKey, promise);

  try {
    return await promise;
  } finally {
    if (inFlightWeather.get(coordKey) === promise) {
      inFlightWeather.delete(coordKey);
    }
  }
}

export function getCachedCurrentWeather(city) {
  return getCachedWeatherBundle(city)?.current || null;
}

export function getCachedFiveDayForecast(city) {
  return getCachedWeatherBundle(city)?.forecast || null;
}

export async function getCurrentWeather(city, options) {
  const bundle = await getWeatherBundle(city, options);
  return bundle.current;
}

export async function getFiveDayForecast(city, options) {
  const bundle = await getWeatherBundle(city, options);
  return bundle.forecast;
}

export function getWeatherIconUrl(iconType) {
  const icons = {
    'clear-day': `<circle cx="32" cy="32" r="13" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/><g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><line x1="32" y1="8" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="56"/><line x1="8" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="56" y2="32"/><line x1="15" y1="15" x2="19.5" y2="19.5"/><line x1="44.5" y1="44.5" x2="49" y2="49"/><line x1="49" y1="15" x2="44.5" y2="19.5"/><line x1="19.5" y1="44.5" x2="15" y2="49"/></g>`,
    'clear-night': `<path d="M40 16a18 18 0 1 0 8 29A15 15 0 0 1 40 16Z" fill="#fde68a" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/><circle cx="46" cy="18" r="2" fill="#ffffff"/><circle cx="51" cy="26" r="1.5" fill="#ffffff"/>`,
    'partly-cloudy-day': `<circle cx="24" cy="23" r="10" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/><path d="M18 46h27a9 9 0 0 0 1-17.9 12 12 0 0 0-23-2.5A10.2 10.2 0 0 0 18 46Z" fill="#ffffff" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>`,
    'partly-cloudy-night': `<path d="M27 14a11 11 0 1 0 5 18 9 9 0 0 1-5-18Z" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/><path d="M18 46h27a9 9 0 0 0 1-17.9 12 12 0 0 0-23-2.5A10.2 10.2 0 0 0 18 46Z" fill="#ffffff" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>`,
    cloudy: `<path d="M16 45h31a9.5 9.5 0 0 0 1-18.9A13 13 0 0 0 23 23.2 10.8 10.8 0 0 0 16 45Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/>`,
    fog: `<path d="M16 36h31a8 8 0 0 0 .8-15.9 11 11 0 0 0-21.3-2.3A9.2 9.2 0 0 0 16 36Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2.2"/><g stroke="#64748b" stroke-width="3" stroke-linecap="round"><line x1="14" y1="43" x2="50" y2="43"/><line x1="19" y1="50" x2="45" y2="50"/></g>`,
    drizzle: `<path d="M16 36h31a8.5 8.5 0 0 0 .8-16.9A11.5 11.5 0 0 0 25.5 17 9.6 9.6 0 0 0 16 36Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/><g stroke="#0ea5e9" stroke-width="2.8" stroke-linecap="round"><line x1="22" y1="43" x2="20" y2="48"/><line x1="32" y1="43" x2="30" y2="48"/><line x1="42" y1="43" x2="40" y2="48"/></g>`,
    rain: `<path d="M16 35h31a8.5 8.5 0 0 0 .8-16.9A11.5 11.5 0 0 0 25.5 16 9.6 9.6 0 0 0 16 35Z" fill="#dbeafe" stroke="#0369a1" stroke-width="2.5"/><g stroke="#0284c7" stroke-width="3" stroke-linecap="round"><line x1="22" y1="42" x2="18" y2="52"/><line x1="33" y1="42" x2="29" y2="52"/><line x1="44" y1="42" x2="40" y2="52"/></g>`,
    snow: `<path d="M16 35h31a8.5 8.5 0 0 0 .8-16.9A11.5 11.5 0 0 0 25.5 16 9.6 9.6 0 0 0 16 35Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5"/><g fill="#38bdf8"><circle cx="22" cy="44" r="3"/><circle cx="32" cy="49" r="3"/><circle cx="42" cy="44" r="3"/></g>`,
    thunder: `<path d="M16 34h31a8.5 8.5 0 0 0 .8-16.9A11.5 11.5 0 0 0 25.5 15 9.6 9.6 0 0 0 16 34Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><path d="M34 34l-7 11h6l-3 10 10-13h-6l4-8Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>`,
  };

  const body = icons[iconType] || icons.cloudy;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
