import { useState, useEffect } from 'react'
import { decodeWMO } from '../utils/weatherLogic'

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast'
// Fallback: Austin, TX city center
const FALLBACK_COORDS = { lat: 30.2672, lon: -97.7431 }

export function useWeather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    async function fetchWeather(lat, lon) {
      try {
        const params = new URLSearchParams({
          latitude:          lat,
          longitude:         lon,
          current:           'temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m',
          temperature_unit:  'fahrenheit',
          wind_speed_unit:   'mph',
          timezone:          'auto',
        })
        const res  = await fetch(`${OPEN_METEO_URL}?${params}`)
        const data = await res.json()
        const c    = data.current

        setWeather({
          tempF:     c.temperature_2m,
          feelsLike: c.apparent_temperature,
          humidity:  c.relative_humidity_2m,
          windMph:   c.wind_speed_10m,
          wmoCode:   c.weather_code,
          condition: decodeWMO(c.weather_code),
        })
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    if (!navigator.geolocation) {
      fetchWeather(FALLBACK_COORDS.lat, FALLBACK_COORDS.lon)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
      ()    => fetchWeather(FALLBACK_COORDS.lat, FALLBACK_COORDS.lon),
      { timeout: 5000 }
    )
  }, [])

  return { weather, loading, error }
}
