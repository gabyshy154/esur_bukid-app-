// App.jsx — Root component, layout, page routing
import React, { useState, useEffect } from 'react'
import { LanguageProvider, useLang } from './context/LanguageContext'
import { Sidebar } from './components/UI'
import Home      from './pages/Home'
import Learn     from './pages/Learn'
import Tasks     from './pages/Tasks'
import HelpBoard from './pages/HelpBoard'
import Market    from './pages/Market'

// ============================================================
// APP SHELL — wraps everything with language context
// ============================================================
export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  )
}

// ============================================================
// APP SHELL — handles layout, navigation, responsive behavior
// ============================================================
function AppShell() {
  const [page, setPage] = useState('home')
  const [mobileNav, setMobileNav] = useState(false)
  const { t, toggleLang } = useLang()

  // Restore last page on reload
  useEffect(() => {
    const saved = sessionStorage.getItem('bukid_page')
    if (saved) setPage(saved)
  }, [])

  const navigate = (p) => {
    setPage(p)
    setMobileNav(false)
    sessionStorage.setItem('bukid_page', p)
    window.scrollTo(0, 0)
  }

  const pageMap = {
    home:   <Home onNavigate={navigate} />,
    learn:  <Learn />,
    tasks:  <Tasks />,
    help:   <HelpBoard />,
    market: <Market />,
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-page)' }}>

      {/* ── SIDEBAR (desktop, ≥900px) ── */}
      <div className="sidebar-desktop" style={{ display: 'none' }}>
        <Sidebar activePage={page} onNavigate={navigate} />
      </div>

      {/* ── MOBILE DRAWER ── */}
      {mobileNav && (
        <>
          <div
            onClick={() => setMobileNav(false)}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.45)', zIndex: 200,
            }}
          />
          <div style={{
            position: 'fixed', top: 0, left: 0, bottom: 0,
            width: 240, zIndex: 201,
            animation: 'slideIn 0.22s ease',
          }}>
            <Sidebar activePage={page} onNavigate={navigate} />
          </div>
        </>
      )}

      {/* ── MAIN AREA ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* Mobile top bar */}
        <header className="mobile-header" style={{
          background: 'var(--green-800)',
          display: 'flex', alignItems: 'center',
          padding: '0 16px', height: 56, gap: 12,
          flexShrink: 0,
        }}>
          <button
            onClick={() => setMobileNav(true)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#fff', fontSize: 22, padding: 4, lineHeight: 1,
            }}
            aria-label="Open menu"
          >
            ☰
          </button>
          <span style={{ fontSize: 22 }}>🌽</span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 20, fontWeight: 800, color: 'var(--amber-500)',
          }}>Bukid</span>
          <div style={{ flex: 1 }} />
          <button
            onClick={toggleLang}
            style={{
              background: 'rgba(255,255,255,0.15)', border: 'none',
              color: '#fff', borderRadius: 'var(--r-full)',
              padding: '5px 12px', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'var(--font-body)',
            }}
          >
            🌐 {t('lang_toggle')}
          </button>
        </header>

        {/* Desktop top bar (hidden on mobile) */}
        <header className="desktop-header" style={{
          background: 'var(--green-800)',
          display: 'none', alignItems: 'center',
          padding: '0 32px', height: 'var(--header-h)',
          gap: 32, flexShrink: 0,
        }}>
          <nav style={{ display: 'flex', gap: 4, flex: 1 }}>
            {[
              { id: 'home',   label: t('nav_home') },
              { id: 'learn',  label: t('nav_learn') },
              { id: 'tasks',  label: t('nav_tasks') },
              { id: 'help',   label: t('nav_help') },
              { id: 'market', label: t('nav_market') },
            ].map(item => (
              <button key={item.id} onClick={() => navigate(item.id)} style={{
                padding: '6px 16px', borderRadius: 'var(--r-full)',
                border: 'none',
                background: page === item.id ? 'rgba(255,255,255,0.2)' : 'transparent',
                color: page === item.id ? '#fff' : 'rgba(255,255,255,0.65)',
                fontSize: 14, fontWeight: page === item.id ? 600 : 400,
                cursor: 'pointer', fontFamily: 'var(--font-body)',
                transition: 'all 0.15s',
              }}>
                {item.label}
              </button>
            ))}
          </nav>
          <button onClick={toggleLang} style={{
            padding: '6px 16px', borderRadius: 'var(--r-full)',
            border: '1.5px solid rgba(255,255,255,0.3)',
            background: 'transparent', color: 'rgba(255,255,255,0.8)',
            fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            🌐 {t('lang_toggle')}
          </button>
        </header>

        {/* Page content */}
        <main style={{
          flex: 1, padding: '28px 24px 48px',
          maxWidth: 'var(--content-max)',
          width: '100%', margin: '0 auto',
        }}>
          {pageMap[page] || pageMap.home}
        </main>

        {/* Mobile bottom nav */}
        <nav className="mobile-bottom-nav" style={{
          background: 'var(--bg-surface)',
          borderTop: '1.5px solid var(--border)',
          display: 'flex', flexShrink: 0,
        }}>
          {[
            { id: 'home',   icon: '🏠', labelKey: 'nav_home'   },
            { id: 'learn',  icon: '📚', labelKey: 'nav_learn'  },
            { id: 'tasks',  icon: '📋', labelKey: 'nav_tasks'  },
            { id: 'help',   icon: '🤝', labelKey: 'nav_help'   },
            { id: 'market', icon: '📊', labelKey: 'nav_market' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 2,
                padding: '8px 2px',
                background: 'none', border: 'none',
                borderTop: page === item.id ? '2.5px solid var(--green-500)' : '2.5px solid transparent',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{
                fontSize: 10, fontWeight: page === item.id ? 700 : 400,
                color: page === item.id ? 'var(--green-700)' : 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: 0.2,
              }}>
                {t(item.labelKey).split(' ')[0]}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* ── Responsive CSS injected once ── */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to   { transform: translateX(0); }
        }

        /* Mobile: show mobile bars, hide desktop */
        .mobile-header       { display: flex !important; }
        .mobile-bottom-nav   { display: flex !important; }
        .desktop-header      { display: none !important; }
        .sidebar-desktop     { display: none !important; }

        /* Tablet / small desktop (≥700px): show desktop header, hide mobile */
        @media (min-width: 700px) {
          .mobile-header     { display: none !important; }
          .mobile-bottom-nav { display: none !important; }
          .desktop-header    { display: flex !important; }
          main { padding: 32px 32px 48px !important; }
        }

        /* Full desktop (≥960px): show sidebar, hide header nav */
        @media (min-width: 960px) {
          .sidebar-desktop   { display: flex !important; }
          .desktop-header    { display: none !important; }
        }

        /* Home page grid — responsive */
        @media (max-width: 640px) {
          /* Stack weather + tip vertically on narrow screens */
          .home-grid { grid-template-columns: 1fr !important; }
          .quick-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  )
}
