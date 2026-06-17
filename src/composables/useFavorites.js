import { ref } from 'vue'

const STORAGE_KEY = 'weather_favorites'

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveFavorites(favorites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
}

export function useFavorites() {
  const favorites = ref(loadFavorites())

  function addFavorite(weatherData) {
    const exists = favorites.value.some((f) => f.city === weatherData.city)
    if (exists) return

    favorites.value = [
      ...favorites.value,
      {
        city: weatherData.city,
        country: weatherData.country,
        temperature: weatherData.temperature,
        description: weatherData.description,
        humidity: weatherData.humidity,
        windSpeed: weatherData.windSpeed,
        theme: weatherData.theme,
      },
    ]
    saveFavorites(favorites.value)
  }

  function removeFavorite(city) {
    favorites.value = favorites.value.filter((f) => f.city !== city)
    saveFavorites(favorites.value)
  }

  function isFavorite(city) {
    return favorites.value.some((f) => f.city === city)
  }

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  }
}
