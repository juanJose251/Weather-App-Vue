import { ref } from 'vue'
import { getCoordinates, fetchCurrentWeather, fetchForecast } from '../services/weatherApi.js'

export function useWeather() {
  const weather = ref(null)
  const forecast = ref([])
  const loading = ref(false)
  const error = ref('')

  async function search(city) {
    loading.value = true
    error.value = ''

    try {
      // buscar la ciudad una sola vez y usar las coordenadas para las dos peticiones
      const location = await getCoordinates(city)
      const [current, dailyForecast] = await Promise.all([
        fetchCurrentWeather(location),
        fetchForecast(location),
      ])

      weather.value = {
        ...current,
        theme: current.condition,
      }
      forecast.value = dailyForecast
    } catch (err) {
      error.value = err.message || 'Error al buscar el clima'
      weather.value = null
      forecast.value = []
    } finally {
      loading.value = false
    }
  }

  return {
    weather,
    forecast,
    loading,
    error,
    search,
  }
}
