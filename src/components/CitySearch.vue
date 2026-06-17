<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { searchCities } from '../services/weatherApi.js'

const emit = defineEmits(['search'])
const city = ref('')
const suggestions = ref([])
const showSuggestions = ref(false)
const highlightedIndex = ref(-1)
let debounceTimer = null

async function fetchSuggestions() {
  const trimmed = city.value.trim()

  if (trimmed.length < 2) {
    suggestions.value = []
    showSuggestions.value = false
    return
  }

  const results = await searchCities(trimmed)
  suggestions.value = results
  showSuggestions.value = results.length > 0
  highlightedIndex.value = -1
}

watch(city, () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchSuggestions, 300)
})

function selectSuggestion(suggestion) {
  city.value = suggestion.name
  suggestions.value = []
  showSuggestions.value = false
  emit('search', suggestion.name)
}

function handleSearch() {
  const trimmed = city.value.trim()
  if (trimmed) {
    suggestions.value = []
    showSuggestions.value = false
    emit('search', trimmed)
  }
}

function handleKeydown(event) {
  if (!showSuggestions.value) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    highlightedIndex.value = (highlightedIndex.value + 1) % suggestions.value.length
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    highlightedIndex.value = (highlightedIndex.value - 1 + suggestions.value.length) % suggestions.value.length
  } else if (event.key === 'Enter' && highlightedIndex.value >= 0) {
    event.preventDefault()
    selectSuggestion(suggestions.value[highlightedIndex.value])
  } else if (event.key === 'Escape') {
    showSuggestions.value = false
  }
}

function handleClickOutside(event) {
  const wrapper = document.getElementById('city-search-wrapper')
  if (wrapper && !wrapper.contains(event.target)) {
    showSuggestions.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  clearTimeout(debounceTimer)
})
</script>

<template>
  <form @submit.prevent="handleSearch" class="w-full max-w-xl mx-auto">
    <div id="city-search-wrapper" class="relative flex gap-2">
      <div class="flex-1 relative">
        <input
          v-model="city"
          type="text"
          placeholder="Buscar ciudad..."
          autocomplete="off"
          class="w-full px-4 py-3 rounded-lg bg-dark-card border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-primary transition"
          @keydown="handleKeydown"
        />

        <ul
          v-if="showSuggestions"
          class="absolute z-50 w-full mt-2 bg-dark-card border border-white/20 rounded-lg shadow-lg max-h-64 overflow-y-auto"
        >
          <li
            v-for="(suggestion, index) in suggestions"
            :key="`${suggestion.name}-${suggestion.countryCode}-${index}`"
            :class="[
              'px-4 py-3 cursor-pointer transition flex items-center justify-between',
              index === highlightedIndex ? 'bg-blue-primary' : 'hover:bg-white/10',
            ]"
            @click="selectSuggestion(suggestion)"
            @mouseenter="highlightedIndex = index"
          >
            <span class="font-medium">{{ suggestion.name }}</span>
            <span class="text-sm text-gray-400">
              {{ suggestion.admin1 ? `${suggestion.admin1}, ` : '' }}{{ suggestion.country }}
            </span>
          </li>
        </ul>
      </div>

      <button
        type="submit"
        class="px-6 py-3 rounded-lg bg-blue-primary hover:bg-blue-hover text-white font-medium transition"
      >
        Buscar
      </button>
    </div>
  </form>
</template>
