import { ref } from 'vue'

const STORAGE_KEY = 'weather_history'
const MAX_ITEMS = 10

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveHistory(history) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
}

function formatDate(date) {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function useHistory() {
  const history = ref(loadHistory())

  function addToHistory(city) {
    const filtered = history.value.filter((item) => item.city !== city)
    const newEntry = { city, date: formatDate(new Date()) }

    history.value = [newEntry, ...filtered].slice(0, MAX_ITEMS)
    saveHistory(history.value)
  }

  function clearHistory() {
    history.value = []
    saveHistory([])
  }

  return {
    history,
    addToHistory,
    clearHistory,
  }
}
