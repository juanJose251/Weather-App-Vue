<script setup>
import WeatherCard from '../components/WeatherCard.vue'
import { useFavorites } from '../composables/useFavorites.js'

const { favorites, removeFavorite } = useFavorites()

function handleRemove(city) {
  removeFavorite(city)
}
</script>

<template>
  <section class="fade-in space-y-6">
    <h1 class="text-2xl font-bold">Ciudades Favoritas</h1>

    <div v-if="favorites.length === 0" class="container-card text-center text-gray-300">
      No tienes ciudades favoritas guardadas.
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <WeatherCard
        v-for="fav in favorites"
        :key="fav.city"
        :city="fav.city"
        :country="fav.country"
        :temperature="fav.temperature"
        :description="fav.description"
        :humidity="fav.humidity"
        :wind-speed="fav.windSpeed"
        :theme="fav.theme"
        :is-favorite="true"
        @toggle-favorite="handleRemove(fav.city)"
      />
    </div>
  </section>
</template>
