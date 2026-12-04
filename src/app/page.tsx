'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'
import { Layers3D } from '@/components/viz/Layers3D'
import { E2EDiagram } from '@/components/viz/E2EDiagram'

// Journey step imagery (id, credit) — from the reference runtime.
const JI: [string, string][] = [
  ['1536064479547-7ee40b74b807', 'Francisco Venâncio'],
  ['1631217873436-b0fa88e71f0a', 'National Cancer Institute'],
  ['1650295894392-7fea9aa5a5a1', 'Andrew Oklu'],
  ['1576091358783-a212ec293ff3', 'National Cancer Institute'],
  ['1739285388427-d6f85d12a8fc', 'Ninthgrid'],
  ['1585842378054-ee2e52f94ba2', 'TopSphere Media'],
  ['1691139600454-8509688d68f9', 'CDC'],
]

const BENTO: { id: string; cr: string; span?: React.CSSProperties }[] = [
  { id: '1631217873436-b0fa88e71f0a', cr: 'National Cancer Institute / Unsplash', span: { gridRow: 'span 2', gridColumn: 'span 2' } },
  { id: '1650295894392-7fea9aa5a5a1', cr: 'Andrew Oklu / Unsplash' },
  { id: '1576091358783-a212ec293ff3', cr: 'National Cancer Institute / Unsplash' },
  { id: '1691139600454-8509688d68f9', cr: 'CDC / Unsplash' },
  { id: '1558494949-ef010cbdcc31', cr: 'Taylor Vick / Unsplash', span: { gridColumn: 'span 2' } },
]

export default function HomePage() {
  const { t, p, tick: k, go } = useDesign()
  const [layer, setLayer] = useState(0)

  // Journey timeline state (auto-play with manual stops), mirrors the reference.
  const [jAuto, setJAuto] = useState(true)
  const [jBase, setJBase] = useState(0)
  const [jK, setJK] = useState(0)
  const steps = t.journey.steps as any[]
  const jN = steps.length
  const jIdx = jAuto ? (jBase + Math.floor((k - jK) / 3)) % jN : jBase
  const jPh = (((k - jK) % 3) + 1) / 3
  const js = steps[jIdx]
  const jp = p.journey

  const jToggle = () =>
    jAuto ? (setJAuto(false), setJBase(jIdx)) : (setJAuto(true), setJBase(jIdx), setJK(k))

  const layers = t.layers as any[]

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(64px,10vw,140px) 24px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", letterSpacing: '0.04em', color: 'var(--ac)' }}>{t.home.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, fontSize: 'clamp(48px,8.4vw,120px)', lineHeight: 0.95, letterSpacing: '-0.05em', fontWeight: 600 }}>
            <span style={{ display: 'block' }}>{t.home.h1a}</span>
            <span style={{ display: 'block', color: 'var(--mu)' }}>{t.home.h1b}</span>
          </Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 680, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{t.home.lead}</Reveal>
          <Reveal delay={240} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <Link href="/platform" onClick={go('platform')} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, background: 'var(--ac)', color: 'var(--on)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{t.home.a}</Link>
            <Link href="/contact" onClick={go('contact')} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, border: '1px solid var(--ln)', color: 'var(--tx)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{t.home.b}</Link>
          </Reveal>
        </div>
        <Reveal style={{ maxWidth: 1320, margin: 'clamp(48px,6vw,80px) auto 0', position: 'relative', height: 'clamp(420px,54vw,720px)', borderRadius: 32, overflow: 'hidden', background: '#06201C' }}>
          <video
            src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4"
            autoPlay muted loop playsInline preload="auto"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(6,32,28,0) 55%,rgba(6,32,28,0.75) 100%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: 'clamp(20px,3vw,40px)', right: 'clamp(20px,3vw,40px)', bottom: 'clamp(20px,3vw,36px)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(255,255,255,0.75)' }}>NHDB · SANUS · VeriCare · VITALIS</span>
              <strong style={{ fontSize: 'clamp(18px,2vw,24px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#FFFFFF', maxWidth: 560 }}>{t.fabric.sceneT}</strong>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, font: "500 12px 'JetBrains Mono',monospace", color: '#FFFFFF' }}>
              <span className="nhdb-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: '#3DDBB0' }} />{t.fabric.sceneS}
            </span>
          </div>
        </Reveal>
      </section>

      {/* ── Problems ─────────────────────────────────────── */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 56 }}>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 820, fontSize: 'clamp(34px,4.6vw,60px)', lineHeight: 1.04, letterSpacing: '-0.04em', fontWeight: 600, textWrap: 'balance' }}>{t.home.probT}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 40 }}>
            {t.home.probs.map((pr: any, i: number) => (
              <Reveal key={i} delay={i * 80} style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 24, borderTop: '1px solid var(--tx)' }}>
                <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{pr.t}</strong>
                <span style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--mu)' }}>{pr.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bento image grid ─────────────────────────────── */}
      <section style={{ padding: 'clamp(72px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gridAutoRows: 'clamp(220px,24vw,300px)', gap: 16 }}>
          {BENTO.map((b, i) => (
            <Reveal key={i} delay={i * 60} style={{ borderRadius: 28, overflow: 'hidden', background: 'var(--s2)', ...b.span }}>
              <ImageSlot src={UI(b.id)} credit={b.cr} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Journey timeline ─────────────────────────────── */}
      <section id="journey" style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.journey.eyebrow}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 900, fontSize: 'clamp(38px,5.6vw,80px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.journey.h}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 620, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)' }}>{t.journey.l}</Reveal>

          <Reveal style={{ position: 'relative', marginTop: 32, borderRadius: 32, overflow: 'hidden', background: '#06100E', color: '#F2F7F5', minHeight: 'clamp(620px,62vw,760px)', display: 'flex', flexDirection: 'column' }}>
            {steps.map((s: any, i: number) => {
              const [id, cr] = JI[i % JI.length]
              const active = i === jIdx
              return (
                <div key={i} style={{ position: 'absolute', inset: 0, opacity: active ? 1 : 0, transform: `scale(${active ? 1.06 : 1})`, transition: 'opacity 1.2s ease,transform 7s ease-out' }}>
                  <ImageSlot src={UI(id)} credit={`${cr} / Unsplash`} />
                </div>
              )
            })}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(90deg,rgba(6,16,14,0.92) 0%,rgba(6,16,14,0.55) 45%,rgba(6,16,14,0.25) 100%),linear-gradient(0deg,rgba(6,16,14,0.95) 0%,rgba(6,16,14,0) 40%)' }} />

            <div style={{ position: 'relative', flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 32, padding: 'clamp(24px,4vw,56px)', alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 560 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ font: "500 clamp(44px,6vw,88px) 'JetBrains Mono',monospace", letterSpacing: '-0.05em', lineHeight: 1 }}>{js.time}</span>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", padding: '6px 10px', borderRadius: 999, background: 'rgba(61,219,176,0.16)', color: '#3DDBB0' }}>{js.layer}</span>
                </div>
                <span style={{ fontSize: 15, color: 'rgba(242,247,245,0.7)' }}>{js.who}</span>
                <strong style={{ fontSize: 'clamp(30px,3.6vw,48px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.05 }}>{js.t}</strong>
                <span style={{ fontSize: 18, lineHeight: 1.55, color: 'rgba(242,247,245,0.82)', textWrap: 'pretty' }}>{js.d}</span>
              </div>

              <div style={{ justifySelf: 'end', width: '100%', maxWidth: 380, borderRadius: 24, background: 'rgba(10,24,21,0.62)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.12)', padding: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <strong style={{ fontSize: 15, fontWeight: 600 }}>{jp.record}</strong>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, font: "500 12px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>
                    <span className="nhdb-pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: '#3DDBB0' }} />{jp.live}
                  </span>
                </div>
                {steps.map((e: any, i: number) => {
                  const shown = i <= jIdx
                  return (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: 10, padding: '9px 0', opacity: shown ? (i === jIdx ? 1 : 0.6) : 0.12, transform: `translateX(${shown ? '0' : '8px'})`, transition: 'opacity .6s,transform .6s' }}>
                      <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(242,247,245,0.55)' }}>{e.time}</span>
                      <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontSize: 14, fontWeight: 600, color: i === jIdx ? '#3DDBB0' : '#F2F7F5' }}>{e.ev}</span>
                        <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'rgba(242,247,245,0.5)' }}>{e.layer}</span>
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div style={{ position: 'relative', padding: '0 clamp(24px,4vw,56px) clamp(24px,3vw,40px)', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button onClick={jToggle} aria-label={jAuto ? jp.pause : jp.auto} style={{ flex: 'none', width: 44, height: 44, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.3)', background: 'transparent', color: '#F2F7F5', fontSize: 14, cursor: 'pointer' }}>{jAuto ? '❚❚' : '▶'}</button>
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gap: 6 }}>
                  {steps.map((s: any, i: number) => {
                    const c = i === jIdx ? '#F2F7F5' : 'rgba(242,247,245,0.5)'
                    const w = i < jIdx ? '100%' : i === jIdx ? (jAuto ? Math.round(jPh * 100) + '%' : '100%') : '0%'
                    return (
                      <button key={i} onClick={() => { setJBase(i); setJK(k) }} style={{ all: 'unset', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
                        <span style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.18)', overflow: 'hidden' }}>
                          <span style={{ display: 'block', height: '100%', width: w, background: '#3DDBB0', transition: i === jIdx && jAuto ? 'width 1.8s linear' : 'width .3s' }} />
                        </span>
                        <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: c, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.time}</span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: c, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.t}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Layers ───────────────────────────────────────── */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="h2" style={{ margin: 0, fontSize: 'clamp(34px,4.6vw,60px)', lineHeight: 1.04, letterSpacing: '-0.04em', fontWeight: 600 }}>{t.home.layersT}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 620, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)' }}>{t.home.layersL}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,460px),1fr))', gap: 40, alignItems: 'center', marginTop: 24 }}>
            <Reveal style={{ position: 'relative', height: 'clamp(420px,46vw,560px)', borderRadius: 28, background: 'radial-gradient(ellipse at 50% 60%,var(--ac2) 0%,var(--bg) 70%)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Layers3D layers={layers} selected={layer} onSelect={setLayer} />
            </Reveal>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {layers.map((x: any, i: number) => {
                const sel = i === layer
                return (
                  <button key={i} onClick={() => setLayer(i)} style={{ all: 'unset', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10, padding: '22px 0', borderTop: '1px solid var(--ln)' }}>
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                      <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{x.k}</span>
                      <strong style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', color: sel ? 'var(--tx)' : 'var(--mu)' }}>{x.n}</strong>
                      <span style={{ fontSize: 14, color: 'var(--mu)' }}>{x.r}</span>
                    </span>
                    {sel && (
                      <span style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingLeft: 34 }}>
                        <span style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--mu)' }}>{x.d}</span>
                        <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {x.f.map((f: string, fi: number) => (
                            <span key={fi} style={{ fontSize: 13, padding: '6px 10px', borderRadius: 8, background: 'var(--s2)' }}>{f}</span>
                          ))}
                        </span>
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── End-to-end architecture ──────────────────────── */}
      <E2EDiagram id="e2e" />
    </main>
  )
}
