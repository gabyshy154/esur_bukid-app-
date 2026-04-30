// pages/Home.jsx
import React from 'react'
import { useLang } from '../context/LanguageContext'
import { useWeather } from '../hooks/useWeather'
import { TIPS } from '../utils/data'
import { Card, OfflineBanner, SectionTitle } from '../components/UI'

export default function Home({ onNavigate }) {
  const { t } = useLang()
  const { weather, loading, isOffline, source, error, ui, refetch } = useWeather()

  const tip = TIPS[new Date().getDay()]

  const quickActions = [
    { icon: '💧', labelKey: 'home_water_btn', page: 'learn' },
    { icon: '🎬', labelKey: 'home_video_btn', page: 'learn' },
    { icon: '📋', labelKey: 'home_tasks_btn', page: 'tasks' },
    { icon: '🤝', labelKey: 'home_labor_btn', page: 'help'  },
    { icon: '📊', labelKey: 'nav_market',     page: 'market'},
    { icon: '🔬', labelKey: 'diag_title',     page: 'learn' },
  ]

  return (
    <div className="animate-in" style={{ maxWidth: 820 }}>
      {/* Greeting */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 30, fontWeight: 800,
          color: 'var(--green-800)', lineHeight: 1.2,
        }}>
          🌾 {t('home_greeting')}
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginTop: 4 }}>
          {t('home_assoc')} · {t('location')}
        </p>
      </div>

      {isOffline && <OfflineBanner message={t('offline_msg')} />}

      {/* Two-column: weather + tip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)',
        gap: 20, marginBottom: 28,
      }}>
        <WeatherCard
          weather={weather} loading={loading}
          ui={ui} t={t}
          source={source} error={error}
          onRefresh={refetch}
        />
        <TipCard tip={tip} t={t} />
      </div>

      {/* Quick actions */}
      <SectionTitle>{t('home_quick')}</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 14,
      }}>
        {quickActions.map(a => (
          <QuickBtn
            key={a.labelKey}
            icon={a.icon}
            label={t(a.labelKey)}
            onClick={() => onNavigate(a.page)}
          />
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────
// WEATHER CARD
// ─────────────────────────────────────────────────
function WeatherCard({ weather, loading, ui, t, source, error, onRefresh }) {
  // Loading skeleton
  if (loading) {
    return (
      <div style={{
        borderRadius: 'var(--r-xl)',
        background: 'linear-gradient(145deg, #1a8c3f, #2daa5a)',
        padding: 24, minHeight: 260,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: 'var(--shadow-lg)',
      }}>
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)' }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🌤️</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{t('loading')}</div>
        </div>
      </div>
    )
  }

  if (!weather) return null

  // Source badge shown at bottom of card
  const sourceBadge = {
    live:  { color: 'rgba(255,255,255,0.35)', text: `🟢 ${t('weather_api_note')}` },
    cache: { color: 'rgba(255,255,255,0.35)', text: `🟡 Cached data` },
    mock:  { color: 'rgba(255,255,255,0.35)', text: weather.noKey
               ? `⚠️ Add VITE_OWM_KEY to .env for live data`
               : `⚠️ Sample data` },
  }
  const badge = sourceBadge[source] ?? sourceBadge.mock

  return (
    <div style={{
      borderRadius: 'var(--r-xl)',
      background: `linear-gradient(145deg, ${ui.bgFrom}, ${ui.bgTo})`,
      padding: 24, color: '#fff',
      boxShadow: 'var(--shadow-lg)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative blob */}
      <div style={{
        position: 'absolute', top: -48, right: -48,
        width: 180, height: 180,
        background: 'rgba(255,255,255,0.07)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -30, left: -30,
        width: 120, height: 120,
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      {/* Header row: icon + refresh button */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
        <div style={{ fontSize: 56, lineHeight: 1 }}>{ui.icon}</div>
        <button
          onClick={onRefresh}
          title="Refresh weather"
          style={{
            background: 'rgba(255,255,255,0.18)', border: 'none',
            borderRadius: 'var(--r-full)', padding: '5px 10px',
            cursor: 'pointer', color: '#fff', fontSize: 16,
            backdropFilter: 'blur(4px)',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
        >
          ↻
        </button>
      </div>

      {/* Status + advice */}
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, marginBottom: 2 }}>
        {t(ui.statusKey)}
      </div>
      <div style={{ fontSize: 14, opacity: 0.92, fontWeight: 500, marginBottom: 16 }}>
        {t(ui.advKey)}
      </div>

      {/* Stats chips */}
      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 16 }}>
        {[
          { icon: '🌡️', val: `${weather.temp}°C` },
          { icon: '🌡️', label: t('weather_feels'), val: `${weather.feelsLike}°C` },
          { icon: '💧', label: t('weather_humidity'), val: `${weather.humidity}%` },
          { icon: '💨', label: t('weather_wind'), val: `${weather.windSpeed} km/h` },
          { icon: '🌧️', label: t('weather_rain_chance'), val: `${weather.rainChance}%` },
        ].map((s, i) => (
          <div key={i} style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: 'var(--r-full)',
            padding: '5px 11px',
            fontSize: 12, fontWeight: 600,
            backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <span>{s.icon}</span>
            {s.label && <span style={{ opacity: 0.8 }}>{s.label}:</span>}
            <span>{s.val}</span>
          </div>
        ))}
      </div>

      {/* 5-day forecast */}
      <div>
        <div style={{
          fontSize: 11, opacity: 0.7, fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8,
        }}>
          {t('weather_forecast')}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {weather.forecast.map((d, i) => (
            <div key={i} style={{
              textAlign: 'center',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: 10, padding: '7px 10px',
              flex: 1,
            }}>
              <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 700 }}>{d.day}</div>
              <div style={{ fontSize: 20, margin: '3px 0' }}>{d.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{d.temp}°</div>
              {d.rain > 0 && (
                <div style={{ fontSize: 10, opacity: 0.75, marginTop: 1 }}>
                  🌧 {d.rain}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Source / error footer */}
      <div style={{ fontSize: 11, color: badge.color, marginTop: 12, lineHeight: 1.4 }}>
        {badge.text}
      </div>

      {/* API error detail (only show if error + not just "offline") */}
      {error && error !== 'offline' && (
        <div style={{
          marginTop: 8, background: 'rgba(0,0,0,0.25)',
          borderRadius: 'var(--r-sm)', padding: '7px 10px',
          fontSize: 11, lineHeight: 1.5,
        }}>
          ❌ {error}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────
// TIP CARD
// ─────────────────────────────────────────────────
function TipCard({ tip, t }) {
  return (
    <Card style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{
        fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
        letterSpacing: 0.6, color: 'var(--text-muted)', marginBottom: 12,
      }}>
        {t('home_tip_label')}
      </div>
      <div style={{ fontSize: 44, marginBottom: 10 }}>{t(tip.iconKey)}</div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 17, fontWeight: 700,
        color: 'var(--green-800)', marginBottom: 8,
      }}>
        {t(tip.titleKey)}
      </div>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {t(tip.textKey)}
      </p>
    </Card>
  )
}

// ─────────────────────────────────────────────────
// QUICK ACTION BUTTON
// ─────────────────────────────────────────────────
function QuickBtn({ icon, label, onClick }) {
  const [hov, setHov] = React.useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? 'var(--green-50)' : 'var(--bg-surface)',
        border: `1.5px solid ${hov ? 'var(--green-200)' : 'var(--border)'}`,
        borderRadius: 'var(--r-lg)',
        padding: '18px 12px',
        cursor: 'pointer', textAlign: 'center',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all 0.15s',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        fontFamily: 'var(--font-body)',
        transform: hov ? 'translateY(-2px)' : 'none',
      }}
    >
      <span style={{ fontSize: 32 }}>{icon}</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-800)', lineHeight: 1.3 }}>
        {label}
      </span>
    </button>
  )
}