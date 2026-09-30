const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

const weatherCodes = {
  0: { description: 'cielo despejado', condition: 'sunny' },
  1: { description: 'principalmente despejado', condition: 'sunny' },
  2: { description: 'parcialmente nublado', condition: 'cloudy' },
  3: { description: 'nublado', condition: 'cloudy' },
  45: { description: 'niebla', condition: 'cloudy' },
  48: { description: 'niebla con escarcha', condition: 'cloudy' },
  51: { description: 'llovizna ligera', condition: 'rainy' },
  53: { description: 'llovizna moderada', condition: 'rainy' },
  55: { description: 'llovizna intensa', condition: 'rainy' },
  56: { description: 'llovizna helada ligera', condition: 'rainy' },
  57: { description: 'llovizna helada intensa', condition: 'rainy' },
  61: { description: 'lluvia ligera', condition: 'rainy' },
  63: { description: 'lluvia moderada', condition: 'rainy' },
  65: { description: 'lluvia intensa', condition: 'rainy' },
  66: { description: 'lluvia helada ligera', condition: 'rainy' },
  67: { description: 'lluvia helada intensa', condition: 'rainy' },
  71: { description: 'nevada ligera', condition: 'snowy' },
  73: { description: 'nevada moderada', condition: 'snowy' },
  75: { description: 'nevada intensa', condition: 'snowy' },
  77: { description: 'granos de nieve', condition: 'snowy' },
  80: { description: 'chubascos ligeros', condition: 'rainy' },
  81: { description: 'chubascos moderados', condition: 'rainy' },
  82: { description: 'chubascos violentos', condition: 'rainy' },
  85: { description: 'chubascos de nieve ligeros', condition: 'snowy' },
  86: { description: 'chubascos de nieve intensos', condition: 'snowy' },
  95: { description: 'tormenta eléctrica', condition: 'stormy' },
  96: { description: 'tormenta con granizo ligero', condition: 'stormy' },
  99: { description: 'tormenta con granizo intenso', condition: 'stormy' },
}

function getWeatherInfo(code) {
  return weatherCodes[code] || { description: 'desconocido', condition: 'night' }
}

export async function getCoordinates(city) {
  const url = `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=es&format=json`
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Error al buscar la ciudad')
  }

  const data = await response.json()

  if (!data.results || data.results.length === 0) {
    throw new Error('Ciudad no encontrada')
  }

  return data.results[0]
}

export async function searchCities(query) {
  if (!query || query.trim().length < 2) return []

  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=8&language=es&format=json`
  const response = await fetch(url)

  if (!response.ok) {
    return []
  }

  const data = await response.json()

  if (!data.results) {
    return []
  }

  return data.results.map((city) => ({
    name: city.name,
    country: city.country,
    countryCode: city.country_code,
    admin1: city.admin1,
    latitude: city.latitude,
    longitude: city.longitude,
  }))
}

export async function fetchCurrentWeather(location) {
  const url = `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Error al obtener el clima actual')
  }

  const data = await response.json()
  const info = getWeatherInfo(data.current.weather_code)

  return {
    city: location.name,
    country: location.country_code,
    temperature: Math.round(data.current.temperature_2m),
    description: info.description,
    humidity: data.current.relative_humidity_2m,
    windSpeed: Math.round(data.current.wind_speed_10m),
    condition: info.condition,
  }
}

export async function fetchForecast(location) {
  const url = `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=auto`
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Error al obtener el pronóstico')
  }

  const data = await response.json()

  // Devolver los próximos 5 días (excluyendo hoy)
  return data.daily.time
    .slice(1, 6)
    .map((time, index) => {
      const code = data.daily.weather_code[index + 1]
      const info = getWeatherInfo(code)

      return {
        // time viene como '2026-09-30', sin la hora new Date() lo toma en UTC
        // y en America mostraba el dia anterior
        date: new Date(`${time}T00:00:00`),
        min: Math.round(data.daily.temperature_2m_min[index + 1]),
        max: Math.round(data.daily.temperature_2m_max[index + 1]),
        description: info.description,
      }
    })
}
