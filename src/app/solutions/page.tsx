'use client'

import React from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'

const SI: [string, string][] = [
  ['1576671081741-c538eafccfff', 'National Cancer Institute'],
  ['1579165466949-3180a3d056d5', 'CDC'],
  ['1774979161296-bb930552543a', 'Adhitya Sibikumar'],
  ['1585842378054-ee2e52f94ba2', 'TopSphere Media'],
]

export default function SolutionsPage() {
  const { t, tick: k, tab, setTab, fr } = useDesign()
  const items = t.solutions.items as any[]
  const sol = items[tab]
  const [imgId, imgCr] = SI[tab]
  const ph = (fr
    ? ['Photo : équipe soignante en service', 'Photo : technicienne de laboratoire', 'Photo : agent de santé communautaire', 'Photo : patient avec son téléphone']
    : ['Photo: care team on the ward', 'Photo: lab technician', 'Photo: community health worker', 'Photo: patient with phone'])[tab]
  const wf = (t.detail.wfs[tab] as any[]).map((s, i) => {
    const a = i === k % 4
    return { ...s, i: '0' + (i + 1), bg: a ? 'var(--ac2)' : 'var(--s1)', b: a ? 'var(--ac)' : 'var(--ln)' }
  })

  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.solutions.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 980, fontSize: 'clamp(44px,6.6vw,96px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.solutions.h}</Reveal>
        </div>
      </section>

      <section style={{ padding: '56px 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ alignSelf: 'flex-start', display: 'flex', flexWrap: 'wrap', gap: 4, padding: 4, borderRadius: 999, background: 'var(--s2)' }}>
            {items.map((s: any, i: number) => {
              const a = i === tab
              return (
                <button key={i} onClick={() => setTab(i)} style={{ height: 40, padding: '0 18px', borderRadius: 999, border: 'none', background: a ? 'var(--s1)' : 'transparent', color: a ? 'var(--tx)' : 'var(--mu)', font: "600 14px 'Instrument Sans',sans-serif", cursor: 'pointer', boxShadow: a ? '0 2px 8px rgba(0,0,0,0.08)' : 'none', transition: 'background .3s' }}>{s.k}</button>
              )
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: 24, alignItems: 'stretch' }}>
            <div style={{ padding: 'clamp(28px,4vw,48px)', borderRadius: 28, background: 'var(--s1)', border: '1px solid var(--ln)', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{sol.k}</span>
              <h2 style={{ margin: 0, fontSize: 'clamp(30px,3.6vw,44px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 600 }}>{sol.t}</h2>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: 'var(--mu)' }}>{sol.d}</p>
              <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
                {sol.u.map((u: string, i: number) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 0', borderTop: '1px solid var(--ln)', fontSize: 16, lineHeight: 1.45 }}>
                    <span style={{ flex: 'none', width: 22, height: 22, borderRadius: '50%', background: 'var(--ac2)', color: 'var(--ac)', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>{u}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ minHeight: 440, borderRadius: 28, overflow: 'hidden', background: 'var(--s2)' }}>
              <ImageSlot src={UI(imgId)} credit={`${imgCr} / Unsplash`} alt={ph} style={{ minHeight: 440 }} />
            </div>
          </div>

          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{t.detail.wf}</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 16 }}>
              {wf.map((s: any, i: number) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 22, borderRadius: 20, background: s.bg, border: `1px solid ${s.b}`, transition: 'all .5s' }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{s.i}</span>
                  <strong style={{ fontSize: 20, fontWeight: 600 }}>{s.t}</strong>
                  <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>{s.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
