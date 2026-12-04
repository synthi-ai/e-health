'use client'

import React from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'

const AI: Record<string, [string, string]> = {
  gov: ['1758273240360-76b908e7582a', 'Vitaly Gariev'],
  hos: ['1764885518098-781b23d50e7f', 'LEDC'],
  doc: ['1576671081741-c538eafccfff', 'National Cancer Institute'],
  lab: ['1582719471137-c3967ffb1c42', 'National Cancer Institute'],
  ins: ['1739285388427-d6f85d12a8fc', 'Ninthgrid'],
  pat: ['1759593047536-5258c3c6a527', 'Amari Shutters'],
}

export default function ActorsPage() {
  const { t } = useDesign()
  const items = (t.actors.items as any[]).map((a, i) => ({
    ...a, ...t.detail.actors[a.k],
    dir: i % 2 ? 'row-reverse' : 'row', i: '0' + (i + 1),
    img: AI[a.k][0], cr: AI[a.k][1],
  }))

  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.actors.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 980, fontSize: 'clamp(44px,6.6vw,96px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.actors.h}</Reveal>
        </div>
      </section>

      <section style={{ padding: '64px 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'clamp(72px,9vw,128px)' }}>
          {items.map((a: any) => (
            <div key={a.k} id={`actor-${a.k}`} style={{ display: 'flex', flexWrap: 'wrap', flexDirection: a.dir, gap: 'clamp(32px,5vw,64px)', alignItems: 'center', scrollMarginTop: 90 }}>
              <Reveal style={{ flex: '1 1 420px', height: 'clamp(320px,38vw,500px)', borderRadius: 32, overflow: 'hidden', background: 'var(--s2)' }}>
                <ImageSlot src={UI(a.img)} credit={`${a.cr} / Unsplash`} alt={a.t} />
              </Reveal>
              <Reveal style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{a.i}</span>
                <h2 style={{ margin: 0, fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.02, letterSpacing: '-0.04em', fontWeight: 600 }}>{a.t}</h2>
                <p style={{ margin: 0, fontSize: 20, color: 'var(--mu)' }}>{a.n}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: 12, marginTop: 8 }}>
                  <div style={{ padding: 18, borderRadius: 18, background: 'var(--s2)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{t.detail.before}</span>
                    <span style={{ fontSize: 15, lineHeight: 1.45 }}>{a.b}</span>
                  </div>
                  <div style={{ padding: 18, borderRadius: 18, background: 'var(--ac2)', border: '1px solid var(--ac)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.detail.after}</span>
                    <span style={{ fontSize: 15, lineHeight: 1.45 }}>{a.a}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, paddingTop: 18, borderTop: '1px solid var(--ln)' }}>
                  <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.04em', color: 'var(--ac)' }}>{a.v}</span>
                  <span style={{ fontSize: 15, color: 'var(--mu)' }}>{a.m}</span>
                </div>
                <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {a.g.map((g: string, gi: number) => (
                    <span key={gi} style={{ fontSize: 13, padding: '6px 10px', borderRadius: 8, border: '1px solid var(--ln)' }}>{g}</span>
                  ))}
                </span>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
