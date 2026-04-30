// components/UI.jsx — Shared layout + small components

import React, { useState, useEffect, useCallback } from 'react'
import { useLang } from '../context/LanguageContext'

// ============================================================
// SIDEBAR NAVIGATION (desktop website layout)
// ============================================================
export function Sidebar({ activePage, onNavigate }) {
  const { t, toggleLang } = useLang()

  const navItems = [
    { id: 'home',   icon: '🏠', labelKey: 'nav_home' },
    { id: 'learn',  icon: '📚', labelKey: 'nav_learn' },
    { id: 'tasks',  icon: '📋', labelKey: 'nav_tasks' },
    { id: 'help',   icon: '🤝', labelKey: 'nav_help' },
    { id: 'market', icon: '📊', labelKey: 'nav_market' },
  ]

  return (
    <aside style={{
      width: 'var(--sidebar-w)',
      flexShrink: 0,
      background: 'var(--green-800)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 32 }}>🌽</span>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 26, fontWeight: 800,
              color: 'var(--amber-500)',
              letterSpacing: 1,
            }}>Bukid</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: -2 }}>
              Mohon Farmers Assoc.
            </div>
          </div>
        </div>
        <div style={{
          marginTop: 12,
          display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 12, color: 'rgba(255,255,255,0.6)',
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#6fd98c', flexShrink: 0,
            display: 'inline-block',
          }} />
          Sogod, Cebu, PH
        </div>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '8px 12px' }}>
        {navItems.map(item => {
          const active = activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                width: '100%',
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px',
                borderRadius: 'var(--r-md)',
                border: 'none',
                background: active ? 'rgba(255,255,255,0.15)' : 'transparent',
                color: active ? '#fff' : 'rgba(255,255,255,0.65)',
                fontFamily: 'var(--font-body)',
                fontSize: 15, fontWeight: active ? 600 : 400,
                cursor: 'pointer',
                marginBottom: 2,
                transition: 'background 0.15s, color 0.15s',
                borderLeft: active ? '3px solid var(--amber-500)' : '3px solid transparent',
                textAlign: 'left',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{ fontSize: 20, width: 24, textAlign: 'center' }}>{item.icon}</span>
              {t(item.labelKey)}
            </button>
          )
        })}
      </nav>

      {/* Language toggle + bottom info */}
      <div style={{ padding: '16px 12px 20px' }}>
        <button
          onClick={toggleLang}
          style={{
            width: '100%', padding: '10px 14px',
            borderRadius: 'var(--r-md)',
            border: '1.5px solid rgba(255,255,255,0.25)',
            background: 'transparent',
            color: 'rgba(255,255,255,0.8)',
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'var(--font-body)',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <span>🌐</span>
          {t('lang_toggle')}
        </button>
        <div style={{ marginTop: 14, fontSize: 11, color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.5 }}>
          Mohon Farmers Association<br />Sogod, Cebu © 2024
        </div>
      </div>
    </aside>
  )
}

// ============================================================
// TOP HEADER BAR (visible on all pages)
// ============================================================
export function TopHeader({ activePage, onNavigate, onToggleLang }) {
  const { t } = useLang()
  const navItems = [
    { id: 'home',   label: t('nav_home') },
    { id: 'learn',  label: t('nav_learn') },
    { id: 'tasks',  label: t('nav_tasks') },
    { id: 'help',   label: t('nav_help') },
    { id: 'market', label: t('nav_market') },
  ]
  return (
    <header style={{
      background: 'var(--green-800)',
      display: 'flex', alignItems: 'center',
      padding: '0 24px', height: 'var(--header-h)',
      gap: 32,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <span style={{ fontSize: 26 }}>🌽</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--amber-500)' }}>Bukid</span>
      </div>
      <nav style={{ display: 'flex', gap: 4, flex: 1 }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => onNavigate(item.id)} style={{
            padding: '6px 14px', borderRadius: 'var(--r-full)',
            border: 'none', background: activePage === item.id ? 'rgba(255,255,255,0.18)' : 'transparent',
            color: activePage === item.id ? '#fff' : 'rgba(255,255,255,0.65)',
            fontSize: 14, fontWeight: activePage === item.id ? 600 : 400,
            cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}>{item.label}</button>
        ))}
      </nav>
      <button onClick={onToggleLang} style={{
        padding: '6px 14px', borderRadius: 'var(--r-full)',
        border: '1.5px solid rgba(255,255,255,0.3)',
        background: 'transparent', color: 'rgba(255,255,255,0.8)',
        fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>🌐 {t('lang_toggle')}</button>
    </header>
  )
}

// ============================================================
// CARD
// ============================================================
export function Card({ children, style, className }) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--r-lg)',
        boxShadow: 'var(--shadow-sm)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ============================================================
// PAGE HEADER BANNER (top of each page)
// ============================================================
export function PageBanner({ icon, title, subtitle }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, var(--green-800), var(--green-600))',
      borderRadius: 'var(--r-xl)',
      padding: '20px 24px',
      marginBottom: 24,
      display: 'flex', alignItems: 'center', gap: 16,
      boxShadow: 'var(--shadow-md)',
    }}>
      <span style={{ fontSize: 36 }}>{icon}</span>
      <div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22, fontWeight: 700,
          color: '#fff', lineHeight: 1.2,
        }}>{title}</div>
        {subtitle && (
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================================
// BADGE / CHIP
// ============================================================
export function Badge({ children, color = 'green', style: extraStyle }) {
  const colors = {
    green:  { bg: 'var(--green-50)',  text: 'var(--green-700)' },
    amber:  { bg: 'var(--amber-100)', text: 'var(--amber-600)' },
    sky:    { bg: 'var(--sky-100)',   text: 'var(--sky-600)' },
    soil:   { bg: 'var(--soil-100)',  text: 'var(--soil-700)' },
    red:    { bg: 'var(--red-100)',   text: 'var(--red-600)' },
    gray:   { bg: 'var(--gray-100)',  text: 'var(--gray-600)' },
  }
  const c = colors[color] || colors.green
  return (
    <span style={{
      background: c.bg, color: c.text,
      borderRadius: 'var(--r-full)',
      padding: '3px 10px',
      fontSize: 12, fontWeight: 600,
      display: 'inline-block',
      ...extraStyle,
    }}>
      {children}
    </span>
  )
}

// ============================================================
// BUTTON
// ============================================================
export function Button({ children, onClick, variant = 'primary', size = 'md', fullWidth, disabled, style: extra }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    border: 'none', borderRadius: 'var(--r-md)',
    fontFamily: 'var(--font-body)', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'opacity 0.15s, transform 0.1s',
    opacity: disabled ? 0.55 : 1,
    width: fullWidth ? '100%' : undefined,
    ...extra,
  }
  const sizes = {
    sm: { padding: '7px 14px', fontSize: 13 },
    md: { padding: '11px 20px', fontSize: 15 },
    lg: { padding: '14px 24px', fontSize: 16 },
  }
  const variants = {
    primary: { background: 'var(--green-600)', color: '#fff' },
    secondary: { background: 'var(--green-50)', color: 'var(--green-800)', border: '1.5px solid var(--green-200)' },
    amber: { background: 'var(--amber-500)', color: '#fff' },
    ghost: { background: 'transparent', color: 'var(--text-secondary)', border: '1.5px solid var(--border)' },
    danger: { background: 'var(--red-100)', color: 'var(--red-600)' },
  }
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...sizes[size], ...variants[variant] }}
      onMouseEnter={e => !disabled && (e.currentTarget.style.opacity = '0.88')}
      onMouseLeave={e => !disabled && (e.currentTarget.style.opacity = '1')}
      onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'scale(0.97)')}
      onMouseUp={e => !disabled && (e.currentTarget.style.transform = 'scale(1)')}
    >
      {children}
    </button>
  )
}

// ============================================================
// FORM ELEMENTS
// ============================================================
export function Label({ children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--green-800)', marginBottom: 5 }}>
      {children}
    </label>
  )
}

export function Input({ id, value, onChange, placeholder, type = 'text', maxLength }) {
  return (
    <input
      id={id} type={type} value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
      style={{
        width: '100%', padding: '11px 14px',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--r-sm)',
        fontSize: 15, color: 'var(--text-primary)',
        background: 'var(--white)', outline: 'none',
        transition: 'border-color 0.15s',
        fontFamily: 'var(--font-body)',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--green-500)'}
      onBlur={e => e.target.style.borderColor = 'var(--border)'}
    />
  )
}

export function Textarea({ id, value, onChange, placeholder, rows = 3, maxLength }) {
  return (
    <textarea
      id={id} value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows} maxLength={maxLength}
      style={{
        width: '100%', padding: '11px 14px',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--r-sm)',
        fontSize: 15, color: 'var(--text-primary)',
        background: 'var(--white)', outline: 'none',
        resize: 'none',
        transition: 'border-color 0.15s',
        fontFamily: 'var(--font-body)',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--green-500)'}
      onBlur={e => e.target.style.borderColor = 'var(--border)'}
    />
  )
}

export function Select({ id, value, onChange, children }) {
  return (
    <select
      id={id} value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: '100%', padding: '11px 14px',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--r-sm)',
        fontSize: 15, color: 'var(--text-primary)',
        background: 'var(--white)', outline: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--green-500)'}
      onBlur={e => e.target.style.borderColor = 'var(--border)'}
    >
      {children}
    </select>
  )
}

export function FormGroup({ children, style }) {
  return <div style={{ marginBottom: 14, ...style }}>{children}</div>
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
let toastTimer = null
export function useToast() {
  const [msg, setMsg] = useState(null)
  const showToast = useCallback((message) => {
    setMsg(message)
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => setMsg(null), 2800)
  }, [])
  return { msg, showToast }
}

export function Toast({ msg }) {
  if (!msg) return null
  return (
    <div style={{
      position: 'fixed', bottom: 28, left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--green-800)', color: '#fff',
      padding: '11px 24px', borderRadius: 'var(--r-full)',
      fontSize: 14, fontWeight: 600,
      boxShadow: 'var(--shadow-lg)',
      zIndex: 999, whiteSpace: 'nowrap',
      animation: 'toastIn 0.25s ease both',
    }}>
      {msg}
    </div>
  )
}

// ============================================================
// SECTION TITLE
// ============================================================
export function SectionTitle({ children, style }) {
  return (
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: 18, fontWeight: 700,
      color: 'var(--green-800)',
      marginBottom: 12,
      ...style,
    }}>
      {children}
    </div>
  )
}

// ============================================================
// OFFLINE BANNER
// ============================================================
export function OfflineBanner({ message }) {
  return (
    <div style={{
      background: 'var(--amber-100)',
      border: '1.5px solid var(--amber-400)',
      borderRadius: 'var(--r-md)',
      padding: '10px 16px',
      fontSize: 13, fontWeight: 500,
      color: 'var(--amber-600)',
      display: 'flex', alignItems: 'center', gap: 8,
      marginBottom: 16,
    }}>
      <span>📡</span> {message}
    </div>
  )
}

// ============================================================
// EMPTY STATE
// ============================================================
export function EmptyState({ icon, title, subtitle }) {
  return (
    <div style={{
      textAlign: 'center', padding: '48px 20px',
      color: 'var(--text-muted)',
    }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>{icon}</div>
      <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text-secondary)' }}>{title}</div>
      {subtitle && <div style={{ fontSize: 14, marginTop: 4 }}>{subtitle}</div>}
    </div>
  )
}
