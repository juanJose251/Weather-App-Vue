<script setup>
const props = defineProps({
  city: { type: String, required: true },
  country: { type: String, default: '' },
  temperature: { type: Number, required: true },
  description: { type: String, required: true },
  humidity: { type: Number, default: 0 },
  windSpeed: { type: Number, default: 0 },
  theme: { type: String, default: 'sunny' },
  isFavorite: { type: Boolean, default: false },
  showFavorite: { type: Boolean, default: true },
})

const emit = defineEmits(['toggle-favorite'])

function getThemeClasses(theme) {
  const themes = {
    sunny: 'from-orange-400 to-yellow-300',
    cloudy: 'from-gray-400 to-gray-300',
    rainy: 'from-blue-600 to-blue-400',
    snowy: 'from-blue-100 to-white',
    stormy: 'from-purple-800 to-gray-700',
    night: 'from-indigo-900 to-purple-900',
  }
  return themes[theme] || themes.sunny
}
</script>

<template>
  <div
    :class="[
      'relative rounded-2xl p-8 text-white shadow-lg bg-gradient-to-br',
      getThemeClasses(theme),
    ]"
  >
    <button
      v-if="showFavorite"
      type="button"
      @click="emit('toggle-favorite')"
      class="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
      :title="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        :class="isFavorite ? 'fill-yellow-400 text-yellow-400' : 'fill-none text-white'"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    </button>

    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div>
        <h2 class="text-3xl font-bold">{{ city }} {{ country }}</h2>
        <p class="text-lg capitalize mt-1 opacity-90">{{ description }}</p>
        <div class="mt-4">
          <span class="text-6xl font-bold">{{ temperature }}°</span>
        </div>
      </div>
      <div class="flex flex-col gap-3 text-sm md:text-right">
        <div class="bg-white/20 rounded-lg px-4 py-2">
          <span class="opacity-80">Humedad:</span>
          <span class="font-semibold ml-2">{{ humidity }}%</span>
        </div>
        <div class="bg-white/20 rounded-lg px-4 py-2">
          <span class="opacity-80">Viento:</span>
          <span class="font-semibold ml-2">{{ windSpeed }} km/h</span>
        </div>
      </div>
    </div>
  </div>
</template>
