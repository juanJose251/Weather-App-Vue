# Weather App (Vue 3)

Weather app made with Vue 3. You search a city and it shows the current weather and the forecast for the next 5 days. You can save cities as favorites and see your last searches.

I made this project to practice Vue 3 with the Composition API, composables and consuming a public API.

**Demo:** _coming soon_

## Features

- City search with suggestions while you type (debounce of 300 ms and keyboard navigation)
- Current weather: temperature, description, humidity and wind
- 5 day forecast with min / max temperature
- The card changes its colors depending on the weather (sunny, cloudy, rainy, etc.)
- Favorite cities saved in localStorage
- Search history (last 10 cities)
- 3 pages with Vue Router: Home, Favoritos, Historial

## Tech stack

- Vue 3 (`<script setup>`, Composition API)
- Vue Router
- Tailwind CSS
- Vite
- [Open-Meteo API](https://open-meteo.com/) (geocoding + forecast, no API key needed)

## Project structure

```
src/
  components/    search input, weather card, forecast card, layout
  composables/   useWeather, useFavorites, useHistory
  services/      weatherApi.js (all the fetch calls)
  views/         Home, Favorites, History
  utils/         format helpers
```

## Run it locally

```bash
npm install
npm run dev
```

No `.env` is needed because Open-Meteo is free and doesn't use an API key.

## What I learned

- Moving logic out of the components into composables so the views stay small
- Handling loading and error states when calling an API
- Dates without time (`2026-09-30`) are parsed in UTC by `new Date()`, which made the forecast show the wrong day in my timezone
