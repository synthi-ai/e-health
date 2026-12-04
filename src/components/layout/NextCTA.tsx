'use client'

import React from 'react'
import Link from 'next/link'
import { useDesign } from '@/components/design/DesignProvider'
import { PAGE_ORDER, pathForPage } from '@/content'

/** The "next page" band shown at the bottom of every page except home. */
export function NextCTA() {
  const { t, page, go } = useDesign()
  if (page === 'home') return null

  const i = PAGE_ORDER.indexOf(page as any)
  const nid = PAGE_ORDER[i + 1]
  if (!nid) return null

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const n = t.nav.find((x: any) => x.id === nid)
  const label = n ? n.l : t.ui.contact

  return (
    <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
      <Link
        href={pathForPage(nid)}
        onClick={go(nid)}
        style={{
          maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center', gap: 16,
          padding: '32px 0', borderTop: '1px solid var(--tx)', borderBottom: '1px solid var(--ln)',
          color: 'var(--tx)',
        }}
      >
        <span style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{t.journey.next}</span>
        <span style={{ fontSize: 'clamp(32px,4.4vw,60px)', fontWeight: 600, letterSpacing: '-0.04em' }}>{label} →</span>
      </Link>
    </section>
  )
}
