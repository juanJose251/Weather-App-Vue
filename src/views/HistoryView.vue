<script setup>
import { useRouter } from 'vue-router'
import { useHistory } from '../composables/useHistory.js'

const router = useRouter()
const { history, clearHistory } = useHistory()

function selectCity(city) {
  router.push({ name: 'home', query: { city } })
}
</script>

<template>
  <section class="fade-in space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">Historial de Búsquedas</h1>
      <button
        v-if="history.length > 0"
        @click="clearHistory"
        class="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm transition"
      >
        Limpiar historial
      </button>
    </div>

    <div v-if="history.length === 0" class="container-card text-center text-gray-300">
      Aún no has realizado búsquedas.
    </div>

    <div v-else class="container-card divide-y divide-white/10">
      <button
        v-for="item in history"
        :key="item.city + item.date"
        @click="selectCity(item.city)"
        class="w-full flex items-center justify-between py-4 px-2 hover:bg-white/5 transition text-left"
      >
        <span class="font-medium">{{ item.city }}</span>
        <span class="text-sm text-gray-400">{{ item.date }}</span>
      </button>
    </div>
  </section>
</template>
