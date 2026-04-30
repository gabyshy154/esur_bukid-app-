// hooks/useWeather.js
// Fetches real weather from OpenWeatherMap API (free tier).
// Full fallback chain: live API → cached data → mock data.
// Re-fetches every 30 minutes automatically.

import { useState, useEffect, useCallback } from 'react'
import { mapWeatherCondition, WEATHER_UI } from '../utils/data'

// ---------------------------------------------------------------------------
// CONFIG — edit these two lines if you move the farm location
// ---------------------------------------------------------------------------
const LAT = 9.75     // Sogod, Cebu latitude
const LON = 123.55   // Sogod, Cebu longitude
const CACHE_KEY    = 'bukid_weather_cache'
const CACHE_MAX_MS = 30 * 60 * 1000   // 30 minutes before re-fetching

// API key comes from .env file: VITE_OWM_KEY=xxxxx
// Vite exposes it as import.meta.env.VITE_OWM_KEY at build time.
const API_KEY = import.meta.env.VITE_OWM_KEY ?? ''

// ---------------------------------------------------------------------------
// MOCK DATA — shown when there is no API key or no internet
// ---------------------------------------------------------------------------
const MOCK_WEATHER = {
  condition:   'good',
  temp:        31,
  feelsLike:   35,
  humidity:    78,
  windSpeed:   12,
  rainChance:  20,
  description: 'Clear sky',
  cityName:    'Sogod',
  forecast: [
    { day: 'Mon', icon: '☀️',  temp: 31, rain: 10 },
    { day: 'Tue', icon: '🌤️', temp: 30, rain: 20 },
    { day: 'Wed', icon: '🌧️', temp: 28, rain: 80 },
    { day: 'Thu', icon: '⛈️', temp: 27, rain: 90 },
    { day: 'Fri', icon: '🌤️', temp: 29, rain: 25 },
  ],
  isMock: true,
  noKey:  !API_KEY,
}

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------

// Maps OWM icon codes like "01d" → emoji
function emojiFromIcon(code) {
  const prefix = (code ?? '').slice(0, 2)
  const map = {
    '01': '☀️', '02': '🌤️', '03': '⛅',
    '04': '☁️', '09': '🌧️', '10': '🌦️',
    '11': '⛈️', '13': '❄️', '50': '🌫️',
  }
  return map[prefix] ?? '🌤️'
}

// Parse OWM 5-day/3-hour forecast list into one entry per day
function parseForecast(list = []) {
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const seen = new Set()
  const result = []

  for (const item of list) {
    if (result.length >= 5) break
    const date   = new Date(item.dt * 1000)
    const dayKey = date.toDateString()
    if (seen.has(dayKey)) continue
    seen.add(dayKey)
    result.push({
      day:  DAY_NAMES[date.getDay()],
      icon: emojiFromIcon(item.weather?.[0]?.icon),
      temp: Math.round(item.main.temp),
      rain: Math.round((item.pop ?? 0) * 100),
    })
  }
  return result
}

// Read cached weather; return null if missing or too old
function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    const age  = Date.now() - (data.fetchedAt ?? 0)
    // Accept stale cache when offline (no age limit), fresh cache when online
    return data
  } catch {
    return null
  }
}

function isCacheFresh(data) {
  if (!data?.fetchedAt) return false
  return Date.now() - data.fetchedAt < CACHE_MAX_MS
}

function writeCache(data) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)) } catch { /* storage full */ }
}

// Friendly message for OWM HTTP errors
function owmErrorMessage(status, json) {
  if (status === 401) return 'Invalid API key. Check VITE_OWM_KEY in your .env file.'
  if (status === 429) return 'Too many requests. OpenWeatherMap free tier allows 60 calls/min.'
  if (status === 404) return 'Location not found. Check LAT/LON in useWeather.js.'
  return `OpenWeatherMap error ${status}: ${json?.message ?? 'unknown'}`
}

// ---------------------------------------------------------------------------
// MAIN HOOK
// ---------------------------------------------------------------------------
export function useWeather() {
  const [weather,   setWeather]   = useState(null)
  const [loading,   setLoading]   = useState(true)
  const [error,     setError]     = useState(null)   // null = ok, string = message
  const [isOffline, setIsOffline] = useState(!navigator.onLine)
  const [source,    setSource]    = useState('loading') // 'live' | 'cache' | 'mock'

  // Track online/offline status
  useEffect(() => {
    const goOnline  = () => setIsOffline(false)
    const goOffline = () => setIsOffline(true)
    window.addEventListener('online',  goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online',  goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])

  const fetchLive = useCallback(async () => {
    // Guard: no key → show mock, clear error
    if (!API_KEY || API_KEY === 'your_openweathermap_api_key_here') {
      setWeather({ ...MOCK_WEATHER })
      setSource('mock')
      setError(null)
      setLoading(false)
      return
    }

    // Guard: offline → use cache or mock
    if (isOffline) {
      const cached = readCache()
      if (cached) {
        setWeather({ ...cached, isCache: true, isMock: false })
        setSource('cache')
      } else {
        setWeather({ ...MOCK_WEATHER })
        setSource('mock')
      }
      setError('offline')
      setLoading(false)
      return
    }

    // Check cache freshness — skip API if data is recent enough
    const cached = readCache()
    if (cached && isCacheFresh(cached)) {
      setWeather({ ...cached, isCache: false, isMock: false })
      setSource('live')
      setError(null)
      setLoading(false)
      return
    }

    // ---- Fetch from OpenWeatherMap ----
    setLoading(true)
    try {
      const BASE = 'https://api.openweathermap.org/data/2.5'
      const qs   = `lat=${LAT}&lon=${LON}&appid=${API_KEY}&units=metric`

      const [curRes, foreRes] = await Promise.all([
        fetch(`${BASE}/weather?${qs}`),
        fetch(`${BASE}/forecast?${qs}&cnt=40`),
      ])

      // Handle API-level errors (401, 429, etc.)
      if (!curRes.ok) {
        const json = await curRes.json().catch(() => ({}))
        throw new Error(owmErrorMessage(curRes.status, json))
      }

      const cur  = await curRes.json()
      const fore = await foreRes.json()

      const data = {
        condition:   mapWeatherCondition(cur.weather[0].id, cur.main.temp),
        temp:        Math.round(cur.main.temp),
        feelsLike:   Math.round(cur.main.feels_like),
        humidity:    cur.main.humidity,
        windSpeed:   Math.round((cur.wind?.speed ?? 0) * 3.6), // m/s → km/h
        rainChance:  Math.round((fore.list?.[0]?.pop ?? 0) * 100),
        description: cur.weather[0].description,
        cityName:    cur.name || 'Sogod',
        forecast:    parseForecast(fore.list),
        isMock:      false,
        isCache:     false,
        fetchedAt:   Date.now(),
      }

      writeCache(data)
      setWeather(data)
      setSource('live')
      setError(null)

    } catch (err) {
      // Network error or API error — fall back to cache, then mock
      const fallback = readCache()
      if (fallback) {
        setWeather({ ...fallback, isCache: true, isMock: false })
        setSource('cache')
      } else {
        setWeather({ ...MOCK_WEATHER })
        setSource('mock')
      }
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [isOffline])

  // Fetch on mount and whenever online status changes
  useEffect(() => {
    fetchLive()
  }, [fetchLive])

  // Auto-refresh every 30 minutes
  useEffect(() => {
    const timer = setInterval(fetchLive, CACHE_MAX_MS)
    return () => clearInterval(timer)
  }, [fetchLive])

  const ui = WEATHER_UI[weather?.condition ?? 'good'] ?? WEATHER_UI.good

  return {
    weather,
    loading,
    error,
    isOffline,
    source,      // 'live' | 'cache' | 'mock' — useful for debug banner
    ui,
    refetch: fetchLive,
  }
}

// ---------------------------------------------------------------------------
// useLocalStorage — simple persistent state hook
// ---------------------------------------------------------------------------
export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw !== null ? JSON.parse(raw) : defaultValue
    } catch {
      return defaultValue
    }
  })

  const set = useCallback((next) => {
    const resolved = typeof next === 'function' ? next(value) : next
    setValue(resolved)
    try { localStorage.setItem(key, JSON.stringify(resolved)) } catch { /* storage full */ }
  }, [key, value])

  return [value, set]
}