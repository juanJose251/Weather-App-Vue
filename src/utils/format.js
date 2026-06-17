export const formatTemp = (temp) => {
  return Math.round(temp)
}

export const formatDate = (date) => {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(d)
}

export const formatDayName = (date) => {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('es-ES', { weekday: 'short' }).format(d)
}

export const getWeatherTheme = (condition) => {
  const code = condition?.toLowerCase() || ''
  if (code.includes('clear') || code.includes('sun')) return 'sunny'
  if (code.includes('rain') || code.includes('drizzle')) return 'rainy'
  if (code.includes('cloud')) return 'cloudy'
  if (code.includes('snow')) return 'snowy'
  if (code.includes('thunder') || code.includes('storm')) return 'stormy'
  return 'night'
}

