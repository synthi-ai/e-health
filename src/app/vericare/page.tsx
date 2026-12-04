'use client'

import React from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'
import { qrCells } from '@/components/viz/qr'

export default function VericarePage() {
  const { t, tick: k, fr } = useDesign()
  const cells = qrCells()

  const vc = {
    rx: fr ? 'Ordonnance' : 'Prescription',
    block: fr ? 'Bloc' : 'Block',
    meds: fr
      ? [{ n: 'Amlodipine 5 mg', d: '1 comprimé le matin · 30 jours' }, { n: 'Metformine 850 mg', d: '2 fois par jour · 30 jours' }]
      : [{ n: 'Amlodipine 5 mg', d: '1 tablet each morning · 30 days' }, { n: 'Metformin 850 mg', d: 'Twice daily · 30 days' }],
    hash: Array.from({ length: 64 }, (_, i) => '0123456789abcdef'[(i * 7 + k * (i % 5 + 3) + i * i) % 16]).join(''),
    blocks: [0, 1, 2, 3, 4].map(j => {
      const last = j === 4
      return { n: (4812305 + k + j).toLocaleString(fr ? 'fr-FR' : 'en-US'), bc: last ? 'var(--ac)' : 'var(--ln)', bg: last ? 'var(--ac2)' : 'transparent' }
    }),
  }

  const vSteps = (t.vericare.steps as any[]).map((s, i) => {
    const a = k % 4
    return { ...s, i: '0' + (i + 1), w: i <= a ? '100%' : '0%', tc: i === a ? 'var(--tx)' : 'var(--mu)' }
  })

  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.vericare.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 980, fontSize: 'clamp(44px,6.6vw,96px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.vericare.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 700, fontSize: 20, lineHeight: 1.5, color: 'var(--mu)' }}>{t.vericare.l}</Reveal>
        </div>
      </section>

      <section style={{ padding: '64px 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 'clamp(24px,4vw,48px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 32, alignItems: 'center' }}>
          {/* Prescription receipt */}
          <div style={{ borderRadius: 20, background: 'var(--bg)', border: '1px solid var(--ln)', padding: 24, display: 'flex', flexDirection: 'column', gap: 14, transform: 'rotate(-2deg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 15 }}>{vc.rx}</strong>
              <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>RX-2026-08841</span>
            </div>
            <span style={{ fontSize: 13, color: 'var(--mu)' }}>{t.vericare.scan.by}</span>
            {vc.meds.map((m, i) => (
              <div key={i} style={{ padding: '12px 0', borderTop: '1px solid var(--ln)', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{m.n}</span>
                <span style={{ fontSize: 13, color: 'var(--mu)' }}>{m.d}</span>
              </div>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(21,1fr)', width: 112, aspectRatio: '1', gap: 0, marginTop: 6 }}>
              {cells.map((c, i) => <span key={i} style={{ background: c }} />)}
            </div>
          </div>

          {/* Hash + blocks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>SHA-256</span>
            <span style={{ font: "500 14px 'JetBrains Mono',monospace", wordBreak: 'break-all', lineHeight: 1.6, color: 'var(--ac)' }}>{vc.hash}</span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', overflow: 'hidden' }}>
              {vc.blocks.map((b, i) => (
                <span key={i} style={{ flex: 'none', display: 'flex', flexDirection: 'column', gap: 2, padding: '10px 12px', borderRadius: 12, border: `1.5px solid ${b.bc}`, background: b.bg, font: "500 11px 'JetBrains Mono',monospace", transition: 'all .5s' }}>
                  <span style={{ color: 'var(--mu)' }}>{vc.block}</span>
                  <span>{b.n}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Success */}
          <div style={{ borderRadius: 24, background: 'var(--ac)', color: 'var(--on)', padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--on)', color: 'var(--ac)', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>
            <strong style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>{t.vericare.scan.ok}</strong>
            <span style={{ fontSize: 14 }}>{t.vericare.scan.by}</span>
            <span style={{ font: "500 12px 'JetBrains Mono',monospace" }}>{t.vericare.scan.at}</span>
          </div>
        </Reveal>

        <div style={{ maxWidth: 1200, margin: '24px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 16 }}>
          {vSteps.map((s: any, i: number) => (
            <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ height: 4, borderRadius: 2, background: 'var(--s2)', overflow: 'hidden' }}>
                <span style={{ display: 'block', height: '100%', width: s.w, background: 'var(--ac)', transition: 'width 1.6s linear' }} />
              </span>
              <strong style={{ fontSize: 20, fontWeight: 600, color: s.tc, transition: 'color .4s' }}>{s.i} {s.t}</strong>
              <span style={{ fontSize: 15, color: 'var(--mu)' }}>{s.d}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding: 'clamp(72px,9vw,128px) 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', borderRadius: 28, overflow: 'hidden', background: 'var(--s2)', height: 'clamp(320px,42vw,560px)' }}>
          <ImageSlot src={UI('1576091358783-a212ec293ff3')} credit="National Cancer Institute / Unsplash" />
        </Reveal>
      </section>

      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 40 }}>
          {t.vericare.uses.map((u: any, i: number) => (
            <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 24, borderTop: '1px solid var(--tx)' }}>
              <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{u.t}</strong>
              <span style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--mu)' }}>{u.d}</span>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
