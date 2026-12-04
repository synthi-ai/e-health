'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useDesign } from '@/components/design/DesignProvider'
import { pathForPage } from '@/content'

function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" style={{ flex: 'none' }}>
      <rect x="0" y="0" width="32" height="32" rx="9" fill="var(--ac)" />
      <path d="M16 7v18M7 16h18" stroke="var(--on)" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      <path d="M10 10h12v12H10z" fill="none" stroke="var(--on)" strokeWidth="2" strokeLinejoin="round" transform="rotate(45 16 16)" />
      <circle cx="16" cy="7.2" r="2.4" fill="var(--on)" />
      <circle cx="24.8" cy="16" r="2.4" fill="var(--on)" />
      <circle cx="16" cy="24.8" r="2.4" fill="var(--on)" />
      <circle cx="7.2" cy="16" r="2.4" fill="var(--on)" />
      <circle cx="16" cy="16" r="3.2" fill="var(--on)" />
    </svg>
  )
}

export function Header() {
  const { t, fr, page, go, toggleLang, toggleTheme } = useDesign()
  const [menu, setMenu] = useState<number | null>(null)

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const menuTop = t.menu.map((m: any, i: number) => {
    const open = menu === i
    const direct = !m.cols
    const act = direct
      ? page === m.p
      : m.cols.some((c: any) => c.items.some((x: any) => x.p === page)) && page !== 'home'
    return {
      l: m.l,
      chev: direct ? '' : '▾',
      rot: open ? '180deg' : '0deg',
      bg: open || act ? 'var(--s2)' : 'transparent',
      c: open || act ? 'var(--tx)' : 'var(--mu)',
      enter: () => setMenu(direct ? null : i),
      onClick: direct ? go(m.p) : () => setMenu(open ? null : i),
    }
  })

  const activeMenu = menu != null ? t.menu[menu] : null
  const panelOpen = !!(activeMenu && activeMenu.cols)

  const close = () => setMenu(null)

  return (
    <header
      onMouseLeave={close}
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'var(--gl)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        borderBottom: '1px solid var(--ln)',
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 24px', minHeight: 60, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <Link href="/" onClick={go('home')} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em', color: 'var(--tx)' }}>
          <BrandMark />
          <span style={{ fontWeight: 800, letterSpacing: '0.02em' }}>NHDB</span>
        </Link>

        <nav className="no-scrollbar" style={{ flex: '1 1 400px', minWidth: 0, display: 'flex', gap: 2, overflowX: 'auto' }}>
          {menuTop.map((m: any, i: number) => (
            <button
              key={i}
              onMouseEnter={m.enter}
              onClick={m.onClick}
              style={{
                flex: 'none', display: 'flex', alignItems: 'center', gap: 6, height: 36,
                padding: '0 clamp(5px,0.75vw,14px)', borderRadius: 999, border: 'none',
                background: m.bg, color: m.c,
                font: "500 clamp(12.5px,1.35vw,14px) 'Instrument Sans',sans-serif",
                cursor: 'pointer', transition: 'background .2s,color .2s',
              }}
            >
              {m.l}
              <span style={{ fontSize: 8, opacity: 0.6, transform: `rotate(${m.rot})`, transition: 'transform .25s' }}>{m.chev}</span>
            </button>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button onClick={toggleLang} style={{ height: 34, padding: '0 12px', borderRadius: 999, border: '1px solid var(--ln)', background: 'transparent', color: 'var(--tx)', font: "600 13px 'JetBrains Mono',monospace", cursor: 'pointer' }}>
            {fr ? 'EN' : 'FR'}
          </button>
          <button onClick={toggleTheme} aria-label={t.ui.theme} style={{ width: 34, height: 34, borderRadius: 999, border: '1px solid var(--ln)', background: 'transparent', color: 'var(--tx)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--tx)', background: 'linear-gradient(90deg,var(--tx) 50%,transparent 50%)' }} />
          </button>
          <Link href="/contact" onClick={go('contact')} style={{ height: 34, padding: '0 16px', borderRadius: 999, background: 'var(--tx)', color: 'var(--bg)', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
            {t.ui.demo}
          </Link>
        </div>
      </div>

      {panelOpen && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: '100%', background: 'var(--bg)', borderBottom: '1px solid var(--ln)', boxShadow: '0 40px 80px -40px rgba(6,30,26,0.35)' }}>
          <div style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 24px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 32 }}>
            {activeMenu.cols.map((c: any, ci: number) => (
              <div key={ci} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ font: "500 11px 'JetBrains Mono',monospace", letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--mu)', padding: '0 12px 10px' }}>{c.h}</span>
                {c.items.map((it: any, ii: number) => (
                  <Link
                    key={ii}
                    href={pathForPage(it.p)}
                    onClick={(e) => { go(it.p, { anchor: it.a, tab: it.tab })(e); close() }}
                    className="nhdb-menu-item"
                    style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '10px 12px', borderRadius: 12, color: 'var(--tx)' }}
                  >
                    <strong style={{ fontSize: 15, fontWeight: 600 }}>{it.l}</strong>
                    <span style={{ fontSize: 13, color: 'var(--mu)' }}>{it.d}</span>
                  </Link>
                ))}
              </div>
            ))}
            <Link
              href={pathForPage(activeMenu.feat.p)}
              onClick={(e) => { go(activeMenu.feat.p, { anchor: activeMenu.feat.a, tab: activeMenu.feat.tab })(e); close() }}
              style={{ alignSelf: 'start', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 8, minHeight: 220, padding: 24, borderRadius: 20, background: 'radial-gradient(circle at 80% 10%,rgba(255,255,255,0.25) 0%,transparent 50%),var(--ac)', color: 'var(--on)' }}
            >
              <span style={{ font: "500 11px 'JetBrains Mono',monospace", letterSpacing: '0.06em', textTransform: 'uppercase' }}>{activeMenu.feat.k}</span>
              <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15 }}>{activeMenu.feat.t}</strong>
              <span style={{ fontSize: 14 }}>{activeMenu.feat.d} →</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
