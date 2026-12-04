'use client'

import React from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'

export default function AboutPage() {
  const { t } = useDesign()
  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.about.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 1040, fontSize: 'clamp(44px,6.6vw,96px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.about.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 720, fontSize: 20, lineHeight: 1.55, color: 'var(--mu)' }}>{t.about.l}</Reveal>
        </div>
        <Reveal style={{ maxWidth: 1200, margin: '56px auto 0', height: 'clamp(320px,44vw,560px)', borderRadius: 32, overflow: 'hidden', background: 'var(--s2)' }}>
          <ImageSlot src={UI('1758273240360-76b908e7582a')} credit="Vitaly Gariev / Unsplash" />
        </Reveal>
      </section>

      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 40 }}>
          {t.about.values.map((v: any, i: number) => (
            <Reveal key={i} delay={i * 80} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 24, borderTop: '1px solid var(--tx)' }}>
              <strong style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>{v.t}</strong>
              <span style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--mu)' }}>{v.d}</span>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
