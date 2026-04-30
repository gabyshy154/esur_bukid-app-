// pages/Market.jsx
import React, { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { useLocalStorage } from '../hooks/useWeather'
import { DEFAULT_MARKET } from '../utils/data'
import {
  PageBanner, Card, Button, Badge, SectionTitle,
  Label, Input, FormGroup, useToast, Toast,
} from '../components/UI'

// ============================================================
// MARKET PRICES PAGE
// Prices are manually updated by barangay staff.
// Stored in localStorage. Shows trend vs previous price.
// Also includes SMS alert setup via Semaphore PH.
// ============================================================

export default function Market() {
  const { t } = useLang()
  const [market, setMarket] = useLocalStorage('bukid_market', DEFAULT_MARKET)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(null)
  const { msg, showToast } = useToast()

  // SMS alert state
  const [smsPhone, setSmsPhone] = useLocalStorage('bukid_sms_phone', '')
  const [smsInput, setSmsInput] = useState('')
  const [smsSaving, setSmsSaving] = useState(false)

  const startEdit = () => {
    setDraft({
      corn:  { ...market.corn,  priceInput: String(market.corn.price)  },
      copra: { ...market.copra, priceInput: String(market.copra.price) },
    })
    setEditing(true)
  }

  const saveEdit = () => {
    const cornPrice  = parseFloat(draft.corn.priceInput)
    const copraPrice = parseFloat(draft.copra.priceInput)
    if (isNaN(cornPrice) || isNaN(copraPrice) || cornPrice <= 0 || copraPrice <= 0) {
      showToast('⚠️ Please enter valid prices')
      return
    }
    setMarket({
      corn:  { price: cornPrice,  unit: 'kg', prev: market.corn.price  },
      copra: { price: copraPrice, unit: 'kg', prev: market.copra.price },
      updatedAt: new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' }),
    })
    setEditing(false)
    setDraft(null)
    showToast('✅ Prices updated!')
  }

  const cancelEdit = () => { setEditing(false); setDraft(null) }

  const saveSms = () => {
    if (!smsInput.trim()) { showToast('⚠️ Please enter a phone number'); return }
    setSmsSaving(true)
    setTimeout(() => {
      setSmsPhone(smsInput.trim())
      setSmsInput('')
      setSmsSaving(false)
      showToast('📱 Phone number saved for SMS alerts!')
    }, 600)
  }

  const trend = (current, prev) => {
    if (!prev || current === prev) return 'same'
    return current > prev ? 'up' : 'down'
  }

  const trendInfo = {
    up:   { label: t('market_trend_up'),   color: 'var(--green-600)',  bg: 'var(--green-50)',  icon: '↑' },
    down: { label: t('market_trend_down'), color: 'var(--red-600)',    bg: 'var(--red-100)',   icon: '↓' },
    same: { label: t('market_trend_same'), color: 'var(--text-muted)', bg: 'var(--gray-100)',  icon: '→' },
  }

  const cornTrend  = trend(market.corn.price,  market.corn.prev)
  const copraTrend = trend(market.copra.price, market.copra.prev)

  return (
    <div className="animate-in" style={{ maxWidth: 700 }}>
      <PageBanner icon="📊" title={t('market_title')} subtitle={t('market_sub')} />

      {/* Price Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 24 }}>
        <PriceCard
          emoji="🌽"
          name={t('market_corn')}
          price={market.corn.price}
          unit={t('market_unit_corn')}
          trend={cornTrend}
          prev={market.corn.prev}
          trendInfo={trendInfo[cornTrend]}
          editing={editing}
          draftValue={draft?.corn?.priceInput ?? ''}
          onDraftChange={v => setDraft(d => ({ ...d, corn: { ...d.corn, priceInput: v } }))}
        />
        <PriceCard
          emoji="🥥"
          name={t('market_copra')}
          price={market.copra.price}
          unit={t('market_unit_copra')}
          trend={copraTrend}
          prev={market.copra.prev}
          trendInfo={trendInfo[copraTrend]}
          editing={editing}
          draftValue={draft?.copra?.priceInput ?? ''}
          onDraftChange={v => setDraft(d => ({ ...d, copra: { ...d.copra, priceInput: v } }))}
        />
      </div>

      {/* Last updated + edit button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          {market.updatedAt
            ? `${t('market_updated')}: ${market.updatedAt}`
            : 'Prices not yet updated'}
        </div>
        {!editing ? (
          <Button variant="secondary" size="sm" onClick={startEdit}>
            ✏️ {t('market_edit_btn')}
          </Button>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="ghost" size="sm" onClick={cancelEdit}>{t('cancel')}</Button>
            <Button size="sm" onClick={saveEdit}>{t('market_save_btn')}</Button>
          </div>
        )}
      </div>

      {/* Price history chart (simple visual bars) */}
      <Card style={{ padding: 22, marginBottom: 24 }}>
        <SectionTitle style={{ fontSize: 15, marginBottom: 16 }}>Price Comparison</SectionTitle>
        <PriceBar
          label={t('market_corn')}
          emoji="🌽"
          current={market.corn.price}
          prev={market.corn.prev}
          maxVal={40}
          color="var(--green-500)"
        />
        <div style={{ height: 12 }} />
        <PriceBar
          label={t('market_copra')}
          emoji="🥥"
          current={market.copra.price}
          prev={market.copra.prev}
          maxVal={80}
          color="var(--amber-500)"
        />
        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 14 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--green-500)', display: 'inline-block' }} /> Current
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--border-strong)', display: 'inline-block' }} /> Previous
          </span>
        </div>
      </Card>

      {/* SMS Alert setup */}
      <Card style={{ padding: 22, marginBottom: 24 }}>
        <SectionTitle style={{ fontSize: 15, marginBottom: 4 }}>📱 SMS Price Alerts</SectionTitle>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.55 }}>
          Get a text message when corn or copra prices are updated. Uses{' '}
          <a
            href="https://semaphore.co"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--green-600)', fontWeight: 600 }}
          >
            Semaphore PH
          </a>
          {' '}(free tier available for Filipino numbers).
        </p>

        {smsPhone ? (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'var(--green-50)', border: '1.5px solid var(--green-200)',
            borderRadius: 'var(--r-md)', padding: '12px 16px',
          }}>
            <span style={{ fontSize: 20 }}>✅</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-800)' }}>Alerts enabled</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginTop: 1 }}>{smsPhone}</div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => { setSmsPhone(''); showToast('📵 SMS alerts disabled') }}>
              Remove
            </Button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <Input
                value={smsInput}
                onChange={setSmsInput}
                placeholder="e.g. 09171234567"
                type="tel"
                maxLength={13}
              />
            </div>
            <Button onClick={saveSms} disabled={smsSaving}>
              {smsSaving ? '...' : 'Enable'}
            </Button>
          </div>
        )}

        <div style={{
          marginTop: 14, padding: '10px 14px',
          background: 'var(--amber-50)', border: '1.5px solid var(--amber-400)',
          borderRadius: 'var(--r-sm)', fontSize: 12, color: 'var(--amber-600)',
        }}>
          ⚙️ <strong>Developer note:</strong> To activate SMS, add your{' '}
          <code style={{ background: 'rgba(0,0,0,0.07)', padding: '1px 5px', borderRadius: 3 }}>VITE_SEMAPHORE_KEY</code>
          {' '}in <code style={{ background: 'rgba(0,0,0,0.07)', padding: '1px 5px', borderRadius: 3 }}>.env</code>
          {' '}and wire the Semaphore API call in <code style={{ background: 'rgba(0,0,0,0.07)', padding: '1px 5px', borderRadius: 3 }}>Market.jsx</code>.
          See <a href="https://semaphore.co/docs" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--amber-600)', fontWeight: 600 }}>semaphore.co/docs</a>.
        </div>
      </Card>

      {/* Staff note */}
      <div style={{
        fontSize: 13, color: 'var(--text-muted)',
        borderTop: '1.5px solid var(--border)', paddingTop: 14,
        lineHeight: 1.6,
      }}>
        📌 {t('market_note')} Prices are stored locally in this browser. For a shared price board visible to all
        farmers, connect this to a PHP/MySQL backend — see the README.
      </div>

      <Toast msg={msg} />
    </div>
  )
}

// ============================================================
// PRICE CARD — big display card for one commodity
// ============================================================
function PriceCard({ emoji, name, price, unit, trendInfo, prev, editing, draftValue, onDraftChange }) {
  return (
    <Card style={{ padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 30 }}>{emoji}</span>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--green-800)' }}>
          {name}
        </div>
      </div>

      {editing ? (
        <div>
          <Label>Price per kg (₱)</Label>
          <input
            type="number"
            value={draftValue}
            onChange={e => onDraftChange(e.target.value)}
            min="0" step="0.50"
            style={{
              width: '100%', padding: '10px 14px',
              border: '2px solid var(--green-400)',
              borderRadius: 'var(--r-sm)',
              fontSize: 22, fontWeight: 700,
              color: 'var(--green-800)',
              outline: 'none',
              fontFamily: 'var(--font-body)',
            }}
          />
        </div>
      ) : (
        <>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 38, fontWeight: 800,
            color: 'var(--green-800)',
            lineHeight: 1,
            marginBottom: 4,
          }}>
            ₱{price.toFixed(2)}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
            {unit}
          </div>
        </>
      )}

      {!editing && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: trendInfo.bg, color: trendInfo.color,
          borderRadius: 'var(--r-full)', padding: '4px 10px',
          fontSize: 12, fontWeight: 600,
        }}>
          {trendInfo.icon} {prev ? `₱${prev.toFixed(2)} prev` : 'First entry'}
        </div>
      )}
    </Card>
  )
}

// ============================================================
// PRICE BAR — simple comparison bar chart
// ============================================================
function PriceBar({ label, emoji, current, prev, maxVal, color }) {
  const currentPct = Math.min((current / maxVal) * 100, 100)
  const prevPct    = Math.min(((prev || 0) / maxVal) * 100, 100)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
        <span style={{ fontWeight: 600 }}>{emoji} {label}</span>
        <span style={{ color: 'var(--text-muted)' }}>₱{current.toFixed(2)} / kg</span>
      </div>
      {/* Current price bar */}
      <div style={{ height: 14, background: 'var(--gray-100)', borderRadius: 'var(--r-full)', overflow: 'hidden', marginBottom: 4 }}>
        <div style={{
          height: '100%', width: `${currentPct}%`,
          background: color, borderRadius: 'var(--r-full)',
          transition: 'width 0.6s ease',
        }} />
      </div>
      {/* Previous price bar */}
      <div style={{ height: 8, background: 'var(--gray-100)', borderRadius: 'var(--r-full)', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${prevPct}%`,
          background: 'var(--border-strong)', borderRadius: 'var(--r-full)',
          transition: 'width 0.6s ease',
        }} />
      </div>
    </div>
  )
}
