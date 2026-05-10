import { useState, useEffect } from 'react'
import useDebounce from './hooks/useDebounce'
import type { WeatherData } from './types/weather'

function getWeatherEmoji(desc: string): string {
  const d = desc.toLowerCase()
  if (d.includes('sunny') || d.includes('clear')) return '☀️'
  if (d.includes('partly cloudy')) return '⛅'
  if (d.includes('cloudy') || d.includes('overcast')) return '☁️'
  if (d.includes('thunder')) return '⛈️'
  if (d.includes('rain') || d.includes('drizzle')) return '🌧️'
  if (d.includes('snow') || d.includes('blizzard')) return '❄️'
  if (d.includes('fog') || d.includes('mist')) return '🌫️'
  if (d.includes('wind')) return '💨'
  return '🌤️'
}

function App() {
  const [city, setCity] = useState<string>('')
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const debouncedCity = useDebounce<string>(city, 700)

  useEffect(() => {
    if (!debouncedCity.trim()) {
      setWeather(null)
      setError('')
      return
    }
    fetchWeather(debouncedCity)
  }, [debouncedCity])

  const fetchWeather = async (cityName: string) => {
    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const res = await fetch(
        `https://wttr.in/${encodeURIComponent(cityName)}?format=j1`
      )

      if (!res.ok) {
        throw new Error('Kota tidak ditemukan. Coba nama kota lain.')
      }

      const text = await res.text()

      if (text.includes('Unknown location')) {
        throw new Error('Kota tidak ditemukan. Coba nama kota lain.')
      }

      const data: WeatherData = JSON.parse(text)
      setWeather(data)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Terjadi kesalahan. Coba lagi.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!city.trim()) {
      setError('Nama kota tidak boleh kosong.')
      return
    }
    fetchWeather(city)
  }

  const handleClear = () => {
    setCity('')
    setWeather(null)
    setError('')
  }

  const current = weather?.current_condition[0]
  const area = weather?.nearest_area[0]
  const today = weather?.weather[0]
  const desc = current?.weatherDesc[0].value ?? ''

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center px-4 py-12">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          🌤 Weather App
        </h1>
        <p className="text-blue-300 text-sm mt-2">
          Cari cuaca kota manapun di dunia
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-md mb-8">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Masukkan nama kota..."
              className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm text-sm transition-all"
            />
            {city && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-300 hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-5 py-3.5 bg-blue-500 hover:bg-blue-400 text-white rounded-2xl font-medium text-sm transition-all active:scale-95 cursor-pointer"
          >
            Cari
          </button>
        </div>
        <p className="text-blue-400 text-xs mt-2 ml-1">
          * Data otomatis diambil saat berhenti mengetik (debounce 700ms)
        </p>
      </form>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center gap-3 text-blue-300">
          <div className="w-10 h-10 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
          <p className="text-sm">Mengambil data cuaca...</p>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="w-full max-w-md bg-red-500/20 border border-red-400/40 rounded-2xl px-5 py-4 flex items-center gap-3">
          <svg className="w-5 h-5 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      {/* Weather Card */}
      {weather && current && area && today && !loading && (
        <div className="w-full max-w-md bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl">

          {/* Top */}
          <div className="px-6 pt-8 pb-6 text-center border-b border-white/10">
            <p className="text-blue-300 text-sm font-medium tracking-widest uppercase mb-3">
              {area.areaName[0].value}, {area.region[0].value}, {area.country[0].value}
            </p>
            <div className="text-7xl mb-2">
              {getWeatherEmoji(desc)}
            </div>
            <h2 className="text-7xl font-bold text-white">
              {current.temp_C}°
            </h2>
            <p className="text-blue-200 capitalize text-base mt-2">{desc}</p>
            <p className="text-blue-400 text-sm mt-1">
              Terasa seperti {current.FeelsLikeC}°C
            </p>
            <div className="flex justify-center gap-4 mt-2 text-sm text-blue-300">
              <span>↑ {today.maxtempC}°</span>
              <span>↓ {today.mintempC}°</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-px bg-white/10">
            <div className="bg-white/5 px-5 py-4">
              <p className="text-blue-400 text-xs uppercase tracking-wider mb-1">Kelembaban</p>
              <p className="text-white font-semibold text-lg">{current.humidity}%</p>
            </div>
            <div className="bg-white/5 px-5 py-4">
              <p className="text-blue-400 text-xs uppercase tracking-wider mb-1">Angin</p>
              <p className="text-white font-semibold text-lg">
                {current.windspeedKmph} km/h {current.winddir16Point}
              </p>
            </div>
            <div className="bg-white/5 px-5 py-4">
              <p className="text-blue-400 text-xs uppercase tracking-wider mb-1">Tekanan</p>
              <p className="text-white font-semibold text-lg">{current.pressure} hPa</p>
            </div>
            <div className="bg-white/5 px-5 py-4">
              <p className="text-blue-400 text-xs uppercase tracking-wider mb-1">Visibilitas</p>
              <p className="text-white font-semibold text-lg">{current.visibility} km</p>
            </div>
            <div className="bg-white/5 px-5 py-4">
              <p className="text-blue-400 text-xs uppercase tracking-wider mb-1">Matahari Terbit</p>
              <p className="text-white font-semibold text-lg">{today.sunrise}</p>
            </div>
            <div className="bg-white/5 px-5 py-4">
              <p className="text-blue-400 text-xs uppercase tracking-wider mb-1">Matahari Terbenam</p>
              <p className="text-white font-semibold text-lg">{today.sunset}</p>
            </div>
          </div>

          {/* Cloud Coverage */}
          <div className="px-6 py-4 flex items-center justify-between">
            <p className="text-blue-400 text-sm">Tutupan Awan</p>
            <div className="flex items-center gap-3">
              <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-400 rounded-full transition-all duration-500"
                  style={{ width: `${current.cloudcover}%` }}
                />
              </div>
              <span className="text-white text-sm font-medium">{current.cloudcover}%</span>
            </div>
          </div>

          {/* 3 Day Forecast */}
          <div className="border-t border-white/10 px-6 py-4">
            <p className="text-blue-400 text-xs uppercase tracking-wider mb-3">3 Hari ke Depan</p>
            <div className="space-y-2">
              {weather.weather.map((day, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-blue-200 text-sm w-24">
                    {i === 0 ? 'Hari ini' : i === 1 ? 'Besok' : new Date(day.date).toLocaleDateString('id-ID', { weekday: 'long' })}
                  </span>
                  <span className="text-xl">
                    {getWeatherEmoji(day.hourly[4]?.weatherDesc[0].value ?? '')}
                  </span>
                  <span className="text-blue-300 text-sm">
                    ↑{day.maxtempC}° ↓{day.mintempC}°
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Empty State */}
      {!weather && !loading && !error && (
        <div className="text-center text-blue-400 mt-4">
          <div className="text-6xl mb-4">🌍</div>
          <p className="text-sm">Ketik nama kota untuk melihat cuaca</p>
        </div>
      )}

    </div>
  )
}

export default App