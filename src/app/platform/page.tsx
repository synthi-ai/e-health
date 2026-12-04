'use client'

import React, { useState } from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'
import { Layers3D } from '@/components/viz/Layers3D'
import { E2EDiagram } from '@/components/viz/E2EDiagram'

export default function PlatformPage() {
  const { t, tick: k, fr } = useDesign()
  const [layer, setLayer] = useState(0)
  const layers = t.layers as any[]

  const flow = (t.platform.flow as any[]).map((s, i) => {
    const a = k % 4
    return { ...s, i: '0' + (i + 1), w: i <= a ? '100%' : '0%', c: i <= a ? 'var(--ac)' : 'var(--mu)', tc: i === a ? 'var(--tx)' : 'var(--mu)' }
  })

  const net = (fr ? ['Hôpitaux', 'Laboratoires', 'Pharmacies', 'Assureurs', 'Ministère', 'Patients'] : ['Hospitals', 'Labs', 'Pharmacies', 'Insurers', 'Ministry', 'Patients']).map((l, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 3
    const x = Math.round(400 + Math.cos(a) * 300), y = Math.round(230 + Math.sin(a) * 170)
    return { l, x, y, lx: (x / 8) + '%', ly: ((y > 230 ? y + 46 : y - 46) / 4.6) + '%', d: `M${x} ${y} L400 230`, r: `M400 230 L${x} ${y}`, dur: (2.6 + i * 0.3) + 's', dur2: (3.4 + i * 0.25) + 's' }
  })

  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.platform.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 980, fontSize: 'clamp(44px,6.6vw,96px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.platform.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 680, fontSize: 20, lineHeight: 1.5, color: 'var(--mu)' }}>{t.platform.l}</Reveal>
        </div>
      </section>

      {/* 3D layers viewer */}
      <section style={{ padding: '64px 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', height: 'clamp(520px,60vw,720px)', borderRadius: 32, background: 'radial-gradient(ellipse at 50% 65%,var(--ac2) 0%,var(--s1) 72%)', border: '1px solid var(--ln)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Layers3D layers={layers} selected={layer} onSelect={setLayer} scale={1.3} />
          <div style={{ position: 'absolute', left: 24, bottom: 24, right: 24, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {layers.map((x: any, i: number) => {
              const sel = i === layer
              return (
                <button key={i} onClick={() => setLayer(i)} style={{ height: 38, padding: '0 14px', borderRadius: 999, border: '1px solid var(--ln)', background: sel ? 'var(--tx)' : 'var(--gl)', color: sel ? 'var(--bg)' : 'var(--tx)', font: "600 13px 'Instrument Sans',sans-serif", cursor: 'pointer' }}>{x.k} · {x.n}</button>
              )
            })}
          </div>
        </Reveal>
        <div style={{ maxWidth: 1200, margin: '24px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 16 }}>
          {layers.map((x: any, i: number) => {
            const sel = i === layer
            return (
              <Reveal key={i} delay={i * 60} onClick={() => setLayer(i)} style={{ cursor: 'pointer', padding: 24, borderRadius: 20, background: 'var(--s1)', border: `1.5px solid ${sel ? 'var(--ac)' : 'var(--ln)'}`, display: 'flex', flexDirection: 'column', gap: 12, transition: 'border-color .3s' }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{x.k} · {x.r}</span>
                <strong style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>{x.n}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{x.d}</span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                  {x.f.map((f: string, fi: number) => (
                    <span key={fi} style={{ fontSize: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--ac)' }} />{f}
                    </span>
                  ))}
                </span>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Two photos */}
      <section style={{ padding: 'clamp(72px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: 16 }}>
          <Reveal style={{ borderRadius: 28, overflow: 'hidden', background: 'var(--s2)', height: 'clamp(280px,32vw,420px)' }}>
            <ImageSlot src={UI('1506399558188-acca6f8cbf41')} credit="imgix / Unsplash" />
          </Reveal>
          <Reveal delay={80} style={{ borderRadius: 28, overflow: 'hidden', background: 'var(--s2)', height: 'clamp(280px,32vw,420px)' }}>
            <ImageSlot src={UI('1739285388427-d6f85d12a8fc')} credit="Ninthgrid / Unsplash" />
          </Reveal>
        </div>
      </section>

      <E2EDiagram id="e2e-p" />

      {/* Flow */}
      <section id="flow" style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40 }}>
          <Reveal as="h2" style={{ margin: 0, fontSize: 'clamp(32px,4.4vw,56px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 600 }}>{t.platform.flowT}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 16 }}>
            {flow.map((s: any, i: number) => (
              <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ height: 4, borderRadius: 2, background: 'var(--s2)', overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '100%', width: s.w, background: 'var(--ac)', transition: 'width 1.6s linear' }} />
                </span>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: s.c }}>{s.i}</span>
                <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', color: s.tc, transition: 'color .4s' }}>{s.t}</strong>
                <span style={{ fontSize: 16, lineHeight: 1.5, color: 'var(--mu)' }}>{s.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Data flow map */}
      <section id="map" style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="h2" style={{ margin: 0, fontSize: 'clamp(32px,4.4vw,56px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 600 }}>{t.platform.mapT}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 620, fontSize: 18, lineHeight: 1.5, color: 'var(--mu)' }}>{t.platform.mapL}</Reveal>
          <Reveal style={{ position: 'relative', marginTop: 16, borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', overflow: 'hidden' }}>
            {net.map((n, i) => (
              <span key={i} style={{ position: 'absolute', left: n.lx, top: n.ly, transform: 'translate(-50%,-50%)', fontSize: 'clamp(11px,1.6vw,14px)', fontWeight: 600, whiteSpace: 'nowrap', color: 'var(--tx)' }}>{n.l}</span>
            ))}
            <svg viewBox="0 0 800 460" style={{ display: 'block', width: '100%', height: 'auto' }} aria-hidden="true">
              {net.map((n, i) => (
                <g key={i}>
                  <path d={n.d} style={{ fill: 'none', stroke: 'var(--ln)', strokeWidth: 1.5 }} />
                  <path className="nhdb-dash" d={n.d} style={{ fill: 'none', stroke: 'var(--ac)', strokeWidth: 1.5, strokeDasharray: '4 8', opacity: 0.6 }} />
                  <circle r="4" style={{ fill: 'var(--ac)' }}><animateMotion dur={n.dur} repeatCount="indefinite" path={n.d} /></circle>
                  <circle r="4" style={{ fill: 'var(--tx)' }}><animateMotion dur={n.dur2} repeatCount="indefinite" path={n.r} /></circle>
                  <circle cx={n.x} cy={n.y} r="30" style={{ fill: 'var(--bg)', stroke: 'var(--ln)', strokeWidth: 1.5 }} />
                  <circle cx={n.x} cy={n.y} r="6" style={{ fill: 'var(--ac)' }} />
                </g>
              ))}
              <circle cx="400" cy="230" r="74" style={{ fill: 'var(--ac2)' }} />
              <circle cx="400" cy="230" r="52" style={{ fill: 'var(--ac)' }} />
              <text x="400" y="226" textAnchor="middle" style={{ fill: 'var(--on)', font: "700 18px 'Instrument Sans',sans-serif" }}>NHDB</text>
              <text x="400" y="246" textAnchor="middle" style={{ fill: 'var(--on)', font: "500 10px 'JetBrains Mono',monospace" }}>CORE</text>
            </svg>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
