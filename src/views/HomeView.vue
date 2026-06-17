<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CitySearch from '../components/CitySearch.vue'
import WeatherCard from '../components/WeatherCard.vue'
import ForecastCard from '../components/ForecastCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import { useWeather } from '../composables/useWeather.js'
import { useFavorites } from '../composables/useFavorites.js'
import { useHistory } from '../composables/useHistory.js'
import { formatDayName } from '../utils/format.js'

const route = useRoute()
const { weather, forecast, loading, error, search } = useWeather()
const { addFavorite, removeFavorite, isFavorite } = useFavorites()
const { addToHistory } = useHistory()

async function handleSearch(city) {
  await search(city)
  if (weather.value) {
    addToHistory(weather.value.city)
  }
}

function toggleFavorite() {
  if (!weather.value) return

  if (isFavorite(weather.value.city)) {
    removeFavorite(weather.value.city)
  } else {
    addFavorite(weather.value)
  }
}

onMounted(() => {
  const cityFromQuery = route.query.city
  if (cityFromQuery) {
    handleSearch(cityFromQuery)
  } else {
    search('San Salvador')
  }
})
</script>

<template>
  <section class="fade-in space-y-8">
    <CitySearch @search="handleSearch" />

    <div v-if="loading" class="container-card">
      <LoadingSpinner />
    </div>

    <div v-else-if="error" class="container-card text-center text-red-300">
      {{ error }}
    </div>

    <div v-else-if="weather" class="space-y-6">
      <WeatherCard
        :city="weather.city"
        :country="weather.country"
        :temperature="weather.temperature"
        :description="weather.description"
        :humidity="weather.humidity"
        :wind-speed="weather.windSpeed"
        :theme="weather.theme"
        :is-favorite="isFavorite(weather.city)"
        @toggle-favorite="toggleFavorite"
      />

      <div>
        <h3 class="text-lg font-semibold mb-4">Pronóstico 5 días</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ForecastCard
            v-for="day in forecast"
            :key="day.date"
            :day="formatDayName(day.date)"
            :min="day.min"
            :max="day.max"
            :description="day.description"
          />
        </div>
      </div>
    </div>

    <div v-else class="container-card text-center text-gray-300">
      Busca una ciudad para ver el clima.
    </div>
  </section>
</template>
