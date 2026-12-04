'use client'

import React from 'react'
import Link from 'next/link'
import { useDesign } from '@/components/design/DesignProvider'
import { pathForPage } from '@/content'

export function Footer() {
  const { t, fr, page, go } = useDesign()

  /* eslint-disable @typescript-eslint/no-explicit-any */
  // nav = every page except home; footNav appends a Contact link.
  const nav = t.nav.filter((n: any) => n.id !== 'home')
  const footNav = [...nav, { id: 'contact', l: t.ui.contact }]
  const brandLong = fr ? 'Infrastructure nationale de santé numérique' : 'National Health Digital Backbone'

  return (
    <footer style={{ marginTop: 'clamp(96px,12vw,160px)', borderTop: '1px solid var(--ln)', padding: '56px 24px 40px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true">
                <rect width="32" height="32" rx="9" fill="var(--ac)" />
                <path d="M16 7v18M7 16h18" stroke="var(--on)" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
                <path d="M10 10h12v12H10z" fill="none" stroke="var(--on)" strokeWidth="2" strokeLinejoin="round" transform="rotate(45 16 16)" />
                <circle cx="16" cy="7.2" r="2.4" fill="var(--on)" />
                <circle cx="24.8" cy="16" r="2.4" fill="var(--on)" />
                <circle cx="16" cy="24.8" r="2.4" fill="var(--on)" />
                <circle cx="7.2" cy="16" r="2.4" fill="var(--on)" />
                <circle cx="16" cy="16" r="3.2" fill="var(--on)" />
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <strong style={{ fontSize: 22, fontWeight: 800, letterSpacing: '0.02em' }}>NHDB</strong>
                <span style={{ fontSize: 13, color: 'var(--mu)' }}>{brandLong}</span>
              </div>
            </div>
            <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{t.foot.tag}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(120px,auto))', gap: '10px 48px', fontSize: 14 }}>
            {footNav.map((n: any, i: number) => (
              <Link key={i} href={pathForPage(n.id)} onClick={go(n.id)} style={{ color: 'var(--mu)' }}>{n.l}</Link>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
            {t.contact.ch.map((c: any, i: number) => (
              <a key={i} href={`mailto:${c.v}`} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ color: 'var(--mu)', fontSize: 12 }}>{c.t}</span>
                <span>{c.v}</span>
              </a>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, paddingTop: 24, borderTop: '1px solid var(--ln)', fontSize: 13, color: 'var(--mu)' }}>
          <span>{t.foot.copy}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            <Link href="/data" onClick={go('data')}>{t.foot.privacy}</Link>
            <Link href="/about" onClick={go('about')}>{t.foot.legal}</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('nhdb-open-consent'))}
              style={{ all: 'unset', cursor: 'pointer', color: 'var(--mu)' }}
            >
              {fr ? 'Gérer les cookies' : 'Manage cookies'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
