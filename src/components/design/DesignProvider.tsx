'use client'

import React, {
  createContext, useContext, useEffect, useMemo, useState, useCallback,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { C, P, pageForPath, pathForPage, type Lang } from '@/content'

type Theme = 'light' | 'dark'

/* eslint-disable @typescript-eslint/no-explicit-any */
interface DesignCtx {
  lang: Lang
  theme: Theme
  tick: number
  page: string
  fr: boolean
  t: any            // C[lang]
  p: any            // P[lang]
  toggleLang: () => void
  toggleTheme: () => void
  go: (page: string, opts?: { anchor?: string; tab?: number }) => (e?: React.MouseEvent) => void
  tab: number
  setTab: (n: number) => void
  fmt: (n: number) => string
}

const Ctx = createContext<DesignCtx | null>(null)

export function useDesign(): DesignCtx {
  const v = useContext(Ctx)
  if (!v) throw new Error('useDesign must be used within DesignProvider')
  return v
}

// Build the Unsplash URL exactly like the reference runtime.
export const UI = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1600&q=70&auto=format&fit=crop`

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const page = pageForPath(pathname || '/')

  const [lang, setLang] = useState<Lang>('fr')
  const [theme, setTheme] = useState<Theme>('light')
  const [tick, setTick] = useState(0)
  // "type" in the reference = the active solution/tab index, shared across the app.
  const [tab, setTab] = useState(0)

  // Restore persisted preferences.
  useEffect(() => {
    try {
      const l = localStorage.getItem('nhdb-lang') as Lang | null
      const th = localStorage.getItem('nhdb-theme') as Theme | null
      if (l === 'fr' || l === 'en') setLang(l)
      if (th === 'light' || th === 'dark') setTheme(th)
    } catch { /* ignore */ }
  }, [])

  // Global 1.8s tick that drives every ambient animation (mirrors the design).
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 1800)
    return () => clearInterval(iv)
  }, [])

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'fr' ? 'en' : 'fr'
      try { localStorage.setItem('nhdb-lang', next) } catch { /* ignore */ }
      return next
    })
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light'
      try { localStorage.setItem('nhdb-theme', next) } catch { /* ignore */ }
      return next
    })
  }, [])

  const go = useCallback(
    (target: string, opts?: { anchor?: string; tab?: number }) =>
      (e?: React.MouseEvent) => {
        if (e) e.preventDefault()
        if (opts?.tab != null) setTab(opts.tab)
        const path = pathForPage(target)
        router.push(path)
        if (opts?.anchor) {
          setTimeout(() => {
            const el = document.getElementById(opts.anchor as string)
            window.scrollTo({
              top: el ? el.getBoundingClientRect().top + window.scrollY - 76 : 0,
              behavior: 'smooth',
            })
          }, 160)
        } else {
          window.scrollTo({ top: 0 })
        }
      },
    [router],
  )

  const fr = lang === 'fr'
  const fmt = useCallback(
    (n: number) => Math.round(n).toLocaleString(fr ? 'fr-FR' : 'en-US'),
    [fr],
  )

  const value = useMemo<DesignCtx>(() => ({
    lang, theme, tick, page, fr,
    t: C[lang], p: P[lang],
    toggleLang, toggleTheme, go, tab, setTab, fmt,
  }), [lang, theme, tick, page, fr, toggleLang, toggleTheme, go, tab, fmt])

  return (
    <Ctx.Provider value={value}>
      <div
        data-theme={theme}
        style={{
          minHeight: '100vh',
          background: 'var(--bg)',
          color: 'var(--tx)',
          fontFamily: "'Instrument Sans', system-ui, sans-serif",
          transition: 'background .4s, color .4s',
        }}
      >
        {children}
      </div>
    </Ctx.Provider>
  )
}
