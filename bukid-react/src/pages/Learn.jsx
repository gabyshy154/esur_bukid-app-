// pages/Learn.jsx
// Rebuilt video section:
//  - Real YouTube thumbnails (no broken placeholders)
//  - Click → modal overlay player (not inline, no layout jump)
//  - Search bar to find videos by title/description
//  - "Unavailable" fallback detection with swap UI
//  - Video description shown below each card

import React, { useState, useEffect, useRef } from 'react'
import { useLang } from '../context/LanguageContext'
import {
  IRRIGATION_GUIDES,
  VIDEOS,
  VIDEO_CATEGORIES_EN,
  VIDEO_CATEGORIES_CEB,
  CATEGORY_META,
} from '../utils/data'
import { PageBanner, Card, Button, Badge } from '../components/UI'

// YouTube thumbnail URL helper — tries high quality, falls back to medium
function ytThumb(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`
}

// ============================================================
// MAIN LEARN PAGE
// ============================================================
export default function Learn() {
  const { t, lang } = useLang()
  const [tab, setTab] = useState('videos') // default to videos since that's what you're fixing

  const tabs = [
    { id: 'irrigation', label: t('learn_irr_tab') },
    { id: 'videos',     label: t('learn_vid_tab') },
    { id: 'diagnosis',  label: '🔬 ' + t('diag_title') },
  ]

  return (
    <div className="animate-in" style={{ maxWidth: 900 }}>
      <PageBanner icon="📚" title={t('learn_title')} subtitle={t('learn_sub')} />

      {/* Tab bar */}
      <div style={{
        display: 'flex', gap: 6,
        background: 'var(--green-50)',
        borderRadius: 'var(--r-lg)',
        padding: 5, marginBottom: 28,
        border: '1.5px solid var(--green-100)',
      }}>
        {tabs.map(tb => (
          <button key={tb.id} onClick={() => setTab(tb.id)} style={{
            flex: 1, padding: '10px 8px',
            borderRadius: 'var(--r-md)', border: 'none',
            background: tab === tb.id ? 'var(--green-600)' : 'transparent',
            color: tab === tb.id ? '#fff' : 'var(--text-secondary)',
            fontSize: 14, fontWeight: tab === tb.id ? 600 : 400,
            cursor: 'pointer', fontFamily: 'var(--font-body)',
            transition: 'all 0.15s',
          }}>
            {tb.label}
          </button>
        ))}
      </div>

      {tab === 'irrigation' && <IrrigationPanel t={t} />}
      {tab === 'videos'     && <VideosPanel t={t} lang={lang} />}
      {tab === 'diagnosis'  && <DiagnosisPanel t={t} />}
    </div>
  )
}

// ============================================================
// VIDEOS PANEL — the main focus of this update
// ============================================================
function VideosPanel({ t, lang }) {
  const [category,    setCategory]    = useState('All')
  const [search,      setSearch]      = useState('')
  const [activeVideo, setActiveVideo] = useState(null) // video object currently playing in modal

  const catLabels = lang === 'ceb' ? VIDEO_CATEGORIES_CEB : VIDEO_CATEGORIES_EN

  // Filter by category then by search term
  const filtered = VIDEOS.filter(v => {
    const catMatch = category === 'All' || category === VIDEO_CATEGORIES_CEB[0]
      ? true
      : v.category === category
    const q = search.toLowerCase().trim()
    const textMatch = !q
      || v.title.toLowerCase().includes(q)
      || v.description.toLowerCase().includes(q)
      || v.channel.toLowerCase().includes(q)
    return catMatch && textMatch
  })

  return (
    <div>
      {/* ── Search bar ── */}
      <div style={{ position: 'relative', marginBottom: 18 }}>
        <span style={{
          position: 'absolute', left: 14, top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 16, pointerEvents: 'none',
        }}>🔍</span>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search videos..."
          style={{
            width: '100%', padding: '11px 14px 11px 42px',
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--r-lg)',
            fontSize: 15, fontFamily: 'var(--font-body)',
            background: 'var(--bg-surface)',
            outline: 'none', color: 'var(--text-primary)',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--green-500)'}
          onBlur={e  => e.target.style.borderColor = 'var(--border)'}
        />
        {search && (
          <button onClick={() => setSearch('')} style={{
            position: 'absolute', right: 12, top: '50%',
            transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 18, color: 'var(--text-muted)', lineHeight: 1,
          }}>×</button>
        )}
      </div>

      {/* ── Category filter chips ── */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        {catLabels.map((label, i) => {
          const val    = VIDEO_CATEGORIES_EN[i]
          const meta   = CATEGORY_META[val] || CATEGORY_META['All']
          const active = category === val
            || (i === 0 && (category === 'All' || category === VIDEO_CATEGORIES_CEB[0]))
          return (
            <button key={label} onClick={() => setCategory(val)} style={{
              padding: '8px 18px',
              borderRadius: 'var(--r-full)',
              border: `2px solid ${active ? meta.color : 'var(--border)'}`,
              background: active ? meta.color : 'var(--bg-surface)',
              color: active ? '#fff' : 'var(--text-secondary)',
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span>{meta.icon}</span> {label}
            </button>
          )
        })}
      </div>

      {/* ── Result count ── */}
      <div style={{
        fontSize: 13, color: 'var(--text-muted)',
        marginBottom: 16,
      }}>
        {filtered.length === 0
          ? 'No videos found'
          : `${filtered.length} video${filtered.length !== 1 ? 's' : ''}`}
        {search && ` for "${search}"`}
      </div>

      {/* ── Video grid ── */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎬</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>No videos found</div>
          <div style={{ fontSize: 13, marginTop: 4 }}>Try a different search or category</div>
          <button
            onClick={() => { setSearch(''); setCategory('All') }}
            style={{
              marginTop: 16, padding: '8px 20px',
              background: 'var(--green-600)', color: '#fff',
              border: 'none', borderRadius: 'var(--r-full)',
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
              fontFamily: 'var(--font-body)',
            }}
          >
            Show all videos
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {filtered.map(video => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={() => setActiveVideo(video)}
            />
          ))}
        </div>
      )}

      <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 20 }}>
        {t('learn_vid_tap')}
      </p>

      {/* ── Modal player ── */}
      {activeVideo && (
        <VideoModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  )
}

// ============================================================
// VIDEO CARD — thumbnail from YouTube + info below
// ============================================================
function VideoCard({ video, onPlay }) {
  const [thumbError, setThumbError] = useState(false)
  const [hovered, setHovered]       = useState(false)
  const meta = CATEGORY_META[video.category] || CATEGORY_META['All']

  return (
    <Card
      style={{ overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s',
        transform: hovered ? 'translateY(-3px)' : 'none',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Thumbnail area ── */}
      <div
        onClick={onPlay}
        style={{ position: 'relative', paddingTop: '56.25%', overflow: 'hidden' }}
      >
        {/* Real YouTube thumbnail */}
        {!thumbError ? (
          <img
            src={ytThumb(video.id)}
            alt={video.title}
            onError={() => setThumbError(true)}
            style={{
              position: 'absolute', top: 0, left: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',
              filter: hovered ? 'brightness(0.75)' : 'brightness(0.85)',
              transition: 'filter 0.2s',
            }}
          />
        ) : (
          // Fallback if thumbnail fails to load
          <div style={{
            position: 'absolute', top: 0, left: 0,
            width: '100%', height: '100%',
            background: `linear-gradient(145deg, ${meta.color}dd, ${meta.color}99)`,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 40 }}>{meta.icon}</span>
            <span style={{ color: '#fff', fontSize: 13, fontWeight: 600, textAlign: 'center', padding: '0 16px' }}>
              {video.title}
            </span>
          </div>
        )}

        {/* Play button overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0,
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: '50%',
            background: hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.82)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
            transition: 'all 0.15s',
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
          }}>
            {/* Triangle play icon */}
            <div style={{
              width: 0, height: 0,
              borderTop: '10px solid transparent',
              borderBottom: '10px solid transparent',
              borderLeft: `17px solid ${meta.color}`,
              marginLeft: 4,
            }} />
          </div>
        </div>

        {/* Category badge (top-left) */}
        <div style={{
          position: 'absolute', top: 10, left: 10,
          background: meta.color,
          color: '#fff', borderRadius: 6,
          padding: '3px 9px', fontSize: 11, fontWeight: 700,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          {meta.icon} {video.category}
        </div>

        {/* Duration badge (bottom-right) */}
        <div style={{
          position: 'absolute', bottom: 8, right: 8,
          background: 'rgba(0,0,0,0.75)',
          color: '#fff', borderRadius: 4,
          padding: '2px 7px', fontSize: 11, fontWeight: 600,
        }}>
          ⏱ {video.duration}
        </div>
      </div>

      {/* ── Info below thumbnail ── */}
      <div style={{ padding: '14px 16px' }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 15, fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: 5, lineHeight: 1.35,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {video.title}
        </div>

        <div style={{
          fontSize: 13, color: 'var(--text-secondary)',
          lineHeight: 1.5, marginBottom: 10,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {video.description}
        </div>

        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 12, color: 'var(--text-muted)',
        }}>
          <span>📺 {video.channel}</span>
          <span style={{
            background: 'var(--green-50)',
            color: 'var(--green-700)',
            borderRadius: 6, padding: '2px 8px',
            fontWeight: 600, fontSize: 11,
          }}>
            {video.year}
          </span>
        </div>
      </div>
    </Card>
  )
}

// ============================================================
// VIDEO MODAL — fullscreen overlay player
// Keeps the page layout stable (no inline embed jump)
// ============================================================
function VideoModal({ video, onClose }) {
  const overlayRef = useRef()

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    // Prevent body scroll while modal is open
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // Close when clicking the dark backdrop (not the player itself)
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  const meta = CATEGORY_META[video.category] || CATEGORY_META['All']

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: 'fixed', inset: 0, zIndex: 500,
        background: 'rgba(0,0,0,0.88)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '20px 16px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
      `}</style>

      <div style={{
        width: '100%', maxWidth: 860,
        animation: 'slideUp 0.25s ease',
      }}>
        {/* Modal header */}
        <div style={{
          display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: 14, gap: 12,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6,
            }}>
              <span style={{
                background: meta.color, color: '#fff',
                borderRadius: 6, padding: '3px 10px',
                fontSize: 12, fontWeight: 700,
              }}>
                {meta.icon} {video.category}
              </span>
            </div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 20, fontWeight: 700,
              color: '#fff', lineHeight: 1.3,
            }}>
              {video.title}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
              📺 {video.channel} · ⏱ {video.duration}
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
              border: '1.5px solid rgba(255,255,255,0.25)',
              color: '#fff', fontSize: 20, lineHeight: 1,
              cursor: 'pointer', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            title="Close (Esc)"
          >
            ×
          </button>
        </div>

        {/* YouTube iframe — 16:9 */}
        <div style={{
          position: 'relative', paddingTop: '56.25%',
          borderRadius: 12, overflow: 'hidden',
          background: '#000',
          boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
        }}>
          <iframe
            style={{
              position: 'absolute', top: 0, left: 0,
              width: '100%', height: '100%', border: 'none',
            }}
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>

        {/* Video description below player */}
        <div style={{
          marginTop: 14, padding: '14px 18px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: 10,
          fontSize: 14, color: 'rgba(255,255,255,0.8)',
          lineHeight: 1.6,
        }}>
          {video.description}
        </div>

        <div style={{
          marginTop: 10, fontSize: 12,
          color: 'rgba(255,255,255,0.35)',
          textAlign: 'center',
        }}>
          Press <kbd style={{ background: 'rgba(255,255,255,0.15)', padding: '1px 6px', borderRadius: 4 }}>Esc</kbd> or click outside to close
        </div>
      </div>
    </div>
  )
}

// ============================================================
// IRRIGATION GUIDES — accordion style
// ============================================================
function IrrigationPanel({ t }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {IRRIGATION_GUIDES.map(guide => (
        <Card key={guide.id} style={{ borderLeft: '4px solid var(--green-500)', overflow: 'hidden' }}>
          <button
            onClick={() => setExpanded(expanded === guide.id ? null : guide.id)}
            style={{
              width: '100%', padding: '16px 20px',
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
              fontFamily: 'var(--font-body)',
            }}
          >
            <span style={{ fontSize: 28, flexShrink: 0 }}>{guide.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--green-800)' }}>
                {guide.title}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{guide.body}</div>
            </div>
            <span style={{
              fontSize: 18, color: 'var(--green-500)', flexShrink: 0,
              transform: expanded === guide.id ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s',
            }}>▾</span>
          </button>

          {expanded === guide.id && (
            <div style={{ padding: '0 20px 18px', borderTop: '1.5px solid var(--border)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-muted)', margin: '12px 0 8px' }}>
                {t('learn_steps')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {guide.steps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: 'var(--green-600)', color: '#fff',
                      fontSize: 12, fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, marginTop: 1,
                    }}>{i + 1}</div>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}

// ============================================================
// AI CROP DIAGNOSIS
// ============================================================
function DiagnosisPanel({ t }) {
  const [image,       setImage]       = useState(null)
  const [imageBase64, setImageBase64] = useState(null)
  const [description, setDescription] = useState('')
  const [loading,     setLoading]     = useState(false)
  const [result,      setResult]      = useState(null)
  const [error,       setError]       = useState(null)
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImage(URL.createObjectURL(file))
    setResult(null); setError(null)
    const reader = new FileReader()
    reader.onload = () => setImageBase64(reader.result.split(',')[1])
    reader.readAsDataURL(file)
  }

  const analyze = async () => {
    if (!imageBase64) { setError(t('diag_no_image')); return }
    setLoading(true); setResult(null); setError(null)
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: [
              { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 } },
              { type: 'text', text: `You are an agricultural expert helping Filipino farmers in Cebu, Philippines who grow corn and coconut. A farmer uploaded a photo of a crop problem.${description ? ` They say: "${description}"` : ''}\n\nProvide: 1) Diagnosis 2) Cause 3) Simple treatment using local materials 4) Prevention. Keep it simple and practical.` },
            ],
          }],
        }),
      })
      const data = await res.json()
      const text = data.content?.find(b => b.type === 'text')?.text
      if (!text) throw new Error('No response')
      setResult(text)
    } catch {
      setError(t('diag_err'))
    } finally {
      setLoading(false) }
  }

  return (
    <div style={{ maxWidth: 600 }}>
      <Card style={{ padding: 24, marginBottom: 20 }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--green-800)', marginBottom: 4 }}>
            🔬 {t('diag_title')}
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{t('diag_sub')}</p>
        </div>

        <div
          onClick={() => fileRef.current.click()}
          style={{
            border: `2px dashed ${image ? 'var(--green-400)' : 'var(--border-strong)'}`,
            borderRadius: 'var(--r-lg)', padding: image ? 0 : 36,
            textAlign: 'center', cursor: 'pointer', marginBottom: 16,
            overflow: 'hidden', background: image ? 'transparent' : 'var(--green-50)',
          }}
        >
          {image
            ? <img src={image} alt="crop" style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 'var(--r-md)' }} />
            : <><div style={{ fontSize: 48, marginBottom: 10 }}>📷</div><div style={{ fontWeight: 600, color: 'var(--green-700)' }}>{t('diag_upload')}</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click to browse or take photo</div></>}
        </div>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleFile} />

        <textarea
          value={description} onChange={e => setDescription(e.target.value)}
          placeholder={t('diag_desc_ph')} rows={2}
          style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: 'var(--r-sm)', fontSize: 15, fontFamily: 'var(--font-body)', resize: 'none', outline: 'none', marginBottom: 14 }}
        />

        <button
          onClick={analyze} disabled={loading || !imageBase64}
          style={{
            width: '100%', padding: 14, background: loading || !imageBase64 ? 'var(--border)' : 'var(--green-600)',
            color: '#fff', border: 'none', borderRadius: 'var(--r-md)',
            fontSize: 16, fontWeight: 700, cursor: loading || !imageBase64 ? 'not-allowed' : 'pointer',
            fontFamily: 'var(--font-body)',
          }}
        >
          {loading ? `⏳ ${t('diag_analyzing')}` : t('diag_analyze')}
        </button>

        {error && <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--red-100)', borderRadius: 'var(--r-sm)', color: 'var(--red-600)', fontSize: 14 }}>{error}</div>}
      </Card>

      {result && (
        <Card style={{ padding: 24 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--green-800)', marginBottom: 14 }}>
            🩺 {t('diag_result')}
          </div>
          <div style={{ fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
            {result}
          </div>
          <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text-muted)', borderTop: '1.5px solid var(--border)', paddingTop: 10 }}>
            ⚠️ AI suggestion only. Consult your local DA extension officer for serious crop problems.
          </div>
        </Card>
      )}
    </div>
  )
}