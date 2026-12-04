'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useDesign } from '@/components/design/DesignProvider'

/* ============================================================
   Consentement cookies — conforme RGPD / recommandations CNIL
   - Refuser aussi simple qu'accepter (pas de dark pattern)
   - Catégories optionnelles OFF par défaut
   - Choix horodaté + versionné (re-demande si la politique change)
   - SSR-safe : rien tant que non monté / choix inconnu
   ============================================================ */

export const CONSENT_VERSION = 1
const STORAGE_KEY = 'nhdb-consent'
export const OPEN_CONSENT_EVENT = 'nhdb-open-consent'

export type ConsentCategory = 'necessary' | 'preferences' | 'analytics'

type ConsentRecord = {
  version: number
  timestamp: string
  categories: Record<ConsentCategory, boolean>
}

function readConsent(): ConsentRecord | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ConsentRecord
    if (parsed.version !== CONSENT_VERSION) return null
    return parsed
  } catch {
    return null
  }
}

function writeConsent(categories: Record<ConsentCategory, boolean>) {
  try {
    const record: ConsentRecord = {
      version: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
      categories: { ...categories, necessary: true },
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
  } catch {
    /* ignore */
  }
}

/** Lecture utilitaire pour, plus tard, ne charger un script tiers que si accepté. */
export function hasConsent(category: Exclude<ConsentCategory, 'necessary'>): boolean {
  return readConsent()?.categories[category] === true
}

const COPY = {
  fr: {
    title: 'Vos données, votre choix',
    body: 'Nous utilisons un stockage strictement nécessaire pour faire fonctionner le site (langue, thème). Les catégories optionnelles ne sont activées qu’avec votre accord. Aucune donnée n’est partagée avec des tiers.',
    more: 'En savoir plus sur la confidentialité',
    acceptAll: 'Tout accepter',
    rejectAll: 'Tout refuser',
    customize: 'Personnaliser',
    save: 'Enregistrer mes choix',
    close: 'Fermer',
    manageTitle: 'Préférences de cookies',
    cats: {
      necessary: { t: 'Nécessaires', d: 'Indispensables au fonctionnement du site (préférence de langue et de thème). Toujours actifs.' },
      preferences: { t: 'Préférences', d: 'Mémorisent des choix d’affichage pour améliorer votre confort de navigation.' },
      analytics: { t: 'Mesure d’audience', d: 'Statistiques de fréquentation anonymisées. Aucune mesure n’est active aujourd’hui.' },
    },
    always: 'Toujours actif',
  },
  en: {
    title: 'Your data, your choice',
    body: 'We use strictly necessary storage to run the site (language, theme). Optional categories are only enabled with your consent. No data is shared with third parties.',
    more: 'Learn more about privacy',
    acceptAll: 'Accept all',
    rejectAll: 'Reject all',
    customize: 'Customize',
    save: 'Save my choices',
    close: 'Close',
    manageTitle: 'Cookie preferences',
    cats: {
      necessary: { t: 'Necessary', d: 'Essential for the site to work (language and theme preference). Always on.' },
      preferences: { t: 'Preferences', d: 'Remember display choices to improve your browsing comfort.' },
      analytics: { t: 'Analytics', d: 'Anonymised traffic statistics. No analytics is active today.' },
    },
    always: 'Always on',
  },
} as const

const pill: React.CSSProperties = {
  minHeight: 44,
  padding: '0 20px',
  borderRadius: 999,
  font: "600 14px 'Instrument Sans',sans-serif",
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'background .2s,border-color .2s,color .2s',
}

export function CookieConsent() {
  const { fr } = useDesign()
  const c = fr ? COPY.fr : COPY.en

  const [mounted, setMounted] = useState(false)
  const [decided, setDecided] = useState(true) // assume decided until we read storage (avoids flash)
  const [panel, setPanel] = useState(false)
  const [prefs, setPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  // Read stored consent only on the client, after mount.
  useEffect(() => {
    setMounted(true)
    const existing = readConsent()
    if (existing) {
      setDecided(true)
      setPrefs(existing.categories.preferences)
      setAnalytics(existing.categories.analytics)
    } else {
      setDecided(false)
    }
  }, [])

  // Allow re-opening the preferences panel from anywhere (e.g. the footer).
  useEffect(() => {
    const open = () => {
      const existing = readConsent()
      if (existing) {
        setPrefs(existing.categories.preferences)
        setAnalytics(existing.categories.analytics)
      }
      setPanel(true)
      setDecided(false)
    }
    window.addEventListener(OPEN_CONSENT_EVENT, open)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open)
  }, [])

  // Move focus into the dialog when it appears.
  useEffect(() => {
    if (!decided && panelRef.current) {
      const btn = panelRef.current.querySelector<HTMLButtonElement>('button')
      btn?.focus()
    }
  }, [decided, panel])

  const persist = useCallback((p: boolean, a: boolean) => {
    writeConsent({ necessary: true, preferences: p, analytics: a })
    setPrefs(p)
    setAnalytics(a)
    setDecided(true)
    setPanel(false)
  }, [])

  if (!mounted || decided) return null

  const Toggle = ({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) => (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      style={{ flex: 'none', width: 44, height: 26, borderRadius: 999, border: 'none', background: on ? 'var(--ac)' : 'var(--s2)', position: 'relative', cursor: 'pointer', transition: 'background .25s' }}
    >
      <span style={{ position: 'absolute', top: 3, left: on ? 21 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.3)', transition: 'left .25s' }} />
    </button>
  )

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={panel ? c.manageTitle : c.title}
      style={{
        position: 'fixed',
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 100,
        margin: '0 auto',
        maxWidth: panel ? 560 : 920,
        background: 'var(--gl)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        border: '1px solid var(--ln)',
        borderRadius: 24,
        boxShadow: '0 40px 80px -32px rgba(6,30,26,0.45)',
        color: 'var(--tx)',
        padding: 'clamp(20px,3vw,28px)',
      }}
      ref={panelRef}
    >
      {!panel ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: '1 1 380px', minWidth: 0 }}>
            <strong style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>{c.title}</strong>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--mu)' }}>
              {c.body}{' '}
              <Link href="/data" style={{ color: 'var(--ac)', fontWeight: 600 }}>{c.more} →</Link>
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <button type="button" onClick={() => setPanel(true)} style={{ ...pill, background: 'transparent', border: '1px solid var(--ln)', color: 'var(--tx)' }}>{c.customize}</button>
            <button type="button" onClick={() => persist(false, false)} style={{ ...pill, background: 'var(--s2)', border: '1px solid var(--ln)', color: 'var(--tx)' }}>{c.rejectAll}</button>
            <button type="button" onClick={() => persist(true, true)} style={{ ...pill, background: 'var(--ac)', border: '1px solid var(--ac)', color: 'var(--on)' }}>{c.acceptAll}</button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <strong style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' }}>{c.manageTitle}</strong>
            <button type="button" aria-label={c.close} onClick={() => setPanel(false)} style={{ width: 32, height: 32, borderRadius: 999, border: '1px solid var(--ln)', background: 'transparent', color: 'var(--tx)', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>×</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Necessary — locked on */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 0', borderTop: '1px solid var(--ln)' }}>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 15, fontWeight: 600 }}>{c.cats.necessary.t}</strong>
                <span style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--mu)' }}>{c.cats.necessary.d}</span>
              </div>
              <span style={{ flex: 'none', font: "600 11px 'JetBrains Mono',monospace", color: 'var(--ac)', padding: '6px 10px', borderRadius: 999, background: 'var(--ac2)' }}>{c.always}</span>
            </div>
            {/* Preferences */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 0', borderTop: '1px solid var(--ln)' }}>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 15, fontWeight: 600 }}>{c.cats.preferences.t}</strong>
                <span style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--mu)' }}>{c.cats.preferences.d}</span>
              </div>
              <Toggle on={prefs} onChange={setPrefs} label={c.cats.preferences.t} />
            </div>
            {/* Analytics */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 0', borderTop: '1px solid var(--ln)', borderBottom: '1px solid var(--ln)' }}>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 15, fontWeight: 600 }}>{c.cats.analytics.t}</strong>
                <span style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--mu)' }}>{c.cats.analytics.d}</span>
              </div>
              <Toggle on={analytics} onChange={setAnalytics} label={c.cats.analytics.t} />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" onClick={() => persist(false, false)} style={{ ...pill, background: 'var(--s2)', border: '1px solid var(--ln)', color: 'var(--tx)' }}>{c.rejectAll}</button>
            <button type="button" onClick={() => persist(true, true)} style={{ ...pill, background: 'transparent', border: '1px solid var(--ln)', color: 'var(--tx)' }}>{c.acceptAll}</button>
            <button type="button" onClick={() => persist(prefs, analytics)} style={{ ...pill, flex: 1, minWidth: 160, background: 'var(--ac)', border: '1px solid var(--ac)', color: 'var(--on)' }}>{c.save}</button>
          </div>
        </div>
      )}
    </div>
  )
}
