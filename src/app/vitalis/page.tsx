'use client'

import React, { useState } from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'
import { qrPath } from '@/components/viz/qr'

const sb: React.CSSProperties = { borderRadius: 18, background: 'var(--s1)', border: '1px solid var(--ln)' }

/** The five VITALIS phone screens, stacked and cross-faded by `cur`. */
function PhoneScreens({ vs, cur, qr, radius = 43 }: { vs: any; cur: number; qr: string; radius?: number }) {
  const vTl = vs.tl.map((r: any) => ({ a: r[0], b: r[1], c: r[2] }))
  const vCs = vs.cs.map((r: any) => ({ n: r[0], r: r[1], bg: r[2] ? 'var(--ac)' : 'var(--s2)', x: r[2] ? '16px' : '2px' }))
  const vRm = vs.rm.map((r: any) => ({ t: r[0], n: r[1], bg: r[2] ? 'var(--ac)' : 'transparent', ck: r[2] ? '✓' : '' }))

  const screens = [0, 1, 2, 3, 4].map(i => ({ i, o: i === cur ? 1 : 0, y: i === cur ? '0' : '12px' }))

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: radius, overflow: 'hidden', background: 'var(--bg)', color: 'var(--tx)', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
      <div style={{ flex: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 22px 6px', font: "600 12px 'Instrument Sans',sans-serif" }}>
        <span>9:41</span>
        <span style={{ width: 76, height: 22, borderRadius: 12, background: '#000' }} />
        <span style={{ width: 20, height: 10, borderRadius: 3, border: '1.5px solid var(--tx)' }} />
      </div>
      <div style={{ position: 'relative', flex: 1, minHeight: 0 }}>
        {screens.map(s => (
          <div key={s.i} style={{ position: 'absolute', inset: 0, padding: '8px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, opacity: s.o, transform: `translateY(${s.y})`, transition: 'opacity .5s,transform .5s cubic-bezier(.16,1,.3,1)', pointerEvents: 'none' }}>
            {s.i === 0 && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{vs.hi}</strong>
                  <span style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--ac2)', color: 'var(--ac)', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AN</span>
                </div>
                <div style={{ borderRadius: 18, background: 'var(--ac)', color: 'var(--on)', padding: 14, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontSize: 11, opacity: 0.85 }}>{vs.next}</span>
                  <strong style={{ fontSize: 14, fontWeight: 600 }}>{vs.appt}</strong>
                  <span style={{ font: "500 11px 'JetBrains Mono',monospace" }}>{vs.when}</span>
                </div>
                <div style={{ ...sb, padding: '4px 12px' }}>
                  {vTl.map((r: any, i: number) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '56px 1fr', gap: 8, padding: '9px 0', whiteSpace: 'nowrap', borderTop: '1px solid var(--ln)' }}>
                      <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{r.a}</span>
                      <span style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{r.b}</span>
                        <span style={{ fontSize: 10, color: 'var(--mu)' }}>{r.c}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {s.i === 1 && (
              <>
                <span style={{ fontSize: 12, color: 'var(--mu)' }}>{vs.resT}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <strong style={{ fontSize: 46, fontWeight: 600, letterSpacing: '-0.04em' }}>{vs.resV}</strong>
                  <span style={{ fontSize: 15, color: 'var(--mu)' }}>{vs.resU}</span>
                </div>
                <div style={{ ...sb, padding: 12 }}>
                  <svg viewBox="0 0 200 70" style={{ width: '100%', height: 'auto', display: 'block' }}>
                    <rect x="0" y="18" width="200" height="30" fill="var(--ac2)" />
                    <path d="M4 40 L36 34 L68 42 L100 30 L132 36 L164 31 L196 33" fill="none" stroke="var(--ac)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="196" cy="33" r="4" fill="var(--ac)" />
                  </svg>
                </div>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--ac)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--ac)' }} />{vs.resN}</span>
                <span style={{ fontSize: 12, lineHeight: 1.45, color: 'var(--mu)' }}>{vs.resE}</span>
              </>
            )}
            {s.i === 2 && (
              <>
                <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{vs.rxT}</strong>
                <div style={{ ...sb, padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  <svg viewBox="0 0 21 21" style={{ width: '62%', height: 'auto', display: 'block' }} shapeRendering="crispEdges"><path d={qr} fill="var(--tx)" /></svg>
                  <span style={{ font: "500 11px 'JetBrains Mono',monospace" }}>{vs.rxId}</span>
                  <span style={{ fontSize: 11, color: 'var(--mu)' }}>{vs.rxDr}</span>
                </div>
                <div style={{ ...sb, padding: '4px 12px' }}>
                  {vs.rxL.map((r: string, i: number) => (
                    <div key={i} style={{ padding: '9px 0', borderTop: '1px solid var(--ln)', fontSize: 12, fontWeight: 600 }}>{r}</div>
                  ))}
                </div>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--ac)' }}>✓ {vs.rxV}</span>
              </>
            )}
            {s.i === 3 && (
              <>
                <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{vs.csT}</strong>
                <div style={{ ...sb, padding: '4px 12px' }}>
                  {vCs.map((r: any, i: number) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '10px 0', borderTop: '1px solid var(--ln)' }}>
                      <span style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{r.n}</span>
                        <span style={{ fontSize: 10, color: 'var(--mu)' }}>{r.r}</span>
                      </span>
                      <span style={{ flex: 'none', width: 34, height: 20, borderRadius: 10, background: r.bg, position: 'relative' }}>
                        <span style={{ position: 'absolute', top: 2, left: r.x, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }} />
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ ...sb, padding: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--ac)' }} />{vs.csLog}</div>
              </>
            )}
            {s.i === 4 && (
              <>
                <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{vs.rmT}</strong>
                <div style={{ ...sb, padding: '4px 12px' }}>
                  {vRm.map((r: any, i: number) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '20px 40px 1fr', gap: 8, alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--ln)' }}>
                      <span style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid var(--ac)', background: r.bg, color: 'var(--on)', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.ck}</span>
                      <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{r.t}</span>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{r.n}</span>
                    </div>
                  ))}
                </div>
                <div style={{ borderRadius: 18, background: 'var(--ac2)', padding: 12, fontSize: 12, fontWeight: 600, color: 'var(--ac)' }}>{vs.rmK}</div>
              </>
            )}
          </div>
        ))}
      </div>
      <div style={{ flex: 'none', display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
        <span style={{ width: 110, height: 4, borderRadius: 2, background: 'var(--tx)', opacity: 0.8 }} />
      </div>
    </div>
  )
}

function PhoneFrame({ width = 300, inner = 43, children }: { width?: number; inner?: number; children: React.ReactNode }) {
  return (
    <div style={{ position: 'relative', width, maxWidth: '100%', aspectRatio: '9 / 19.3', borderRadius: inner + 8, padding: 10, background: 'linear-gradient(145deg,#2A3133,#0A1214 40%,#1C2325)', boxShadow: '0 0 0 1.5px #3A4245 inset,0 60px 120px -40px rgba(6,30,26,0.55)' }}>
      {children}
    </div>
  )
}

const NP = [['8%', '18%'], ['70%', '38%'], ['10%', '66%']]

export default function VitalisPage() {
  const { p, tick: k, fr } = useDesign()
  const pv = p.vit
  const vs = pv.scr
  const qr = qrPath()

  const vhI = Math.floor(k / 2) % 5
  const [vB, setVB] = useState(0)
  const [vK, setVK] = useState(0)
  const vtI = (vB + Math.floor((k - vK) / 3)) % 5
  const vPh = (((k - vK) % 3) + 1) / 3

  const notes = fr
    ? [['Résultat disponible', 'Bilan sanguin · Laboratoire régional'], ['Ordonnance vérifiée', 'Pharmacie du Marché · VeriCare'], ['Accès accordé', 'Dr Fotso peut voir votre dossier']]
    : [['Result available', 'Blood test · Regional laboratory'], ['Prescription verified', 'Pharmacie du Marché · VeriCare'], ['Access granted', 'Dr Fotso can see your record']]
  const vNotes = notes.map((n, i) => { const on = i <= Math.floor(k / 2) % 4; return { t: n[0], d: n[1], x: NP[i][0], y: NP[i][1], o: on ? 1 : 0, ty: on ? '0' : '12px' } })

  const vLog = pv.log.map((r: any, i: number) => {
    const show = i <= (k % 6); const deny = /Refus|Denied/.test(r[3])
    return { at: r[0], who: r[1], what: r[2], st: r[3], bg: deny ? 'rgba(255,90,78,0.16)' : 'rgba(61,219,176,0.14)', c: deny ? '#FF8A7A' : '#3DDBB0', bt: i ? 'rgba(255,255,255,0.08)' : 'transparent', o: show ? 1 : 0.15, x: show ? '0' : '8px' }
  })

  return (
    <main>
      {/* Hero */}
      <section style={{ padding: 'clamp(56px,8vw,112px) 24px 0', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 24 }}>
          <Reveal as="span" style={{ display: 'flex', alignItems: 'center', gap: 10, font: "600 15px 'Instrument Sans',sans-serif" }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--ac)', color: 'var(--on)', fontWeight: 800, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>V</span>{pv.eyebrow}
          </Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, fontSize: 'clamp(46px,7vw,104px)', lineHeight: 0.95, letterSpacing: '-0.055em', fontWeight: 600, textWrap: 'balance', maxWidth: 900 }}>{pv.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 600, fontSize: 'clamp(18px,1.8vw,21px)', lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{pv.l}</Reveal>
          <Reveal delay={200} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
            {[['App Store', pv.dl1], ['Google Play', pv.dl2]].map(([store, dl], i) => (
              <span key={i} style={{ minHeight: 52, padding: '0 20px', borderRadius: 14, background: 'var(--tx)', color: 'var(--bg)', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left' }}>
                <span style={{ fontSize: 10 }}>{dl}</span>
                <strong style={{ fontSize: 17, fontWeight: 600 }}>{store}</strong>
              </span>
            ))}
          </Reveal>
          <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{pv.soon}</span>

          <Reveal style={{ position: 'relative', marginTop: 32, width: '100%', display: 'flex', justifyContent: 'center', padding: '0 0 40px' }}>
            <div style={{ position: 'absolute', left: '50%', top: '12%', width: 'min(720px,100%)', height: '80%', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(ellipse,var(--ac2) 0%,transparent 68%)' }} />
            {vNotes.map((n, i) => (
              <div key={i} style={{ position: 'absolute', left: n.x, top: n.y, zIndex: 2, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 18, background: 'var(--gl)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid var(--ln)', boxShadow: '0 20px 40px -20px rgba(6,30,26,0.35)', textAlign: 'left', opacity: n.o, transform: `translateY(${n.ty})`, transition: 'opacity .6s,transform .6s cubic-bezier(.16,1,.3,1)' }}>
                <span style={{ flex: 'none', width: 30, height: 30, borderRadius: 9, background: 'var(--ac)', color: 'var(--on)', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>V</span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <strong style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>{n.t}</strong>
                  <span style={{ fontSize: 12, color: 'var(--mu)', whiteSpace: 'nowrap' }}>{n.d}</span>
                </span>
              </div>
            ))}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <PhoneFrame width={300} inner={43}><PhoneScreens vs={vs} cur={vhI} qr={qr} radius={43} /></PhoneFrame>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tour */}
      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40 }}>
          <Reveal as="h2" style={{ margin: 0, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600 }}>{pv.tourT}</Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap-reverse', gap: 'clamp(32px,6vw,96px)', alignItems: 'center' }}>
            <div style={{ flex: '1 1 380px', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              {pv.tour.map((f: any, i: number) => {
                const a = i === vtI
                return (
                  <button key={i} onClick={() => { setVB(i); setVK(k) }} style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10, padding: '22px 0', borderTop: '1px solid var(--ln)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: a ? 'var(--ac)' : 'var(--mu)' }}>{f.k}</span>
                      <span style={{ flex: 1, height: 2, borderRadius: 1, background: 'var(--s2)', overflow: 'hidden' }}>
                        <span style={{ display: 'block', height: '100%', width: a ? Math.round(vPh * 100) + '%' : '0%', background: 'var(--ac)', transition: a ? 'width 1.8s linear' : 'width .3s' }} />
                      </span>
                    </span>
                    <strong style={{ fontSize: 'clamp(22px,2.4vw,30px)', fontWeight: 600, letterSpacing: '-0.03em', color: a ? 'var(--tx)' : 'var(--mu)', transition: 'color .4s' }}>{f.t}</strong>
                    <div style={{ display: 'grid', gridTemplateRows: a ? '1fr' : '0fr', transition: 'grid-template-rows .45s ease' }}>
                      <div style={{ overflow: 'hidden' }}>
                        <span style={{ display: 'block', fontSize: 17, lineHeight: 1.55, color: 'var(--mu)', maxWidth: 460 }}>{f.d}</span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
            <Reveal style={{ flex: '1 1 340px', display: 'flex', justifyContent: 'center', padding: '40px 0', borderRadius: 36, background: 'radial-gradient(ellipse at 50% 60%,var(--ac2) 0%,var(--s1) 70%)', border: '1px solid var(--ln)' }}>
              <PhoneFrame width={280} inner={40}><PhoneScreens vs={vs} cur={vtI} qr={qr} radius={40} /></PhoneFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* For everyone */}
      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pv.forT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 820, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pv.forH}</Reveal>
          <Reveal style={{ height: 'clamp(300px,40vw,520px)', borderRadius: 32, overflow: 'hidden', background: 'var(--s2)', marginTop: 12 }}>
            <ImageSlot src={UI('1585842378054-ee2e52f94ba2')} credit="TopSphere Media / Unsplash" />
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: '32px 40px' }}>
            {pv.fors.map((f: any, i: number) => (
              <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 22, borderTop: '1px solid var(--tx)' }}>
                <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{f.k}</span>
                <strong style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>{f.t}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--mu)' }}>{f.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy log (dark) */}
      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', borderRadius: 36, background: '#0A1513', color: '#EAF2EF', padding: 'clamp(28px,5vw,72px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 'clamp(32px,5vw,64px)', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <span style={{ font: "500 13px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>{pv.privT}</span>
            <h2 style={{ margin: 0, fontSize: 'clamp(32px,4vw,56px)', lineHeight: 1.02, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pv.privH}</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: 'rgba(234,242,239,0.72)' }}>{pv.privL}</p>
          </div>
          <div style={{ borderRadius: 24, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 20px' }}>
            {vLog.map((r: any, i: number) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4px 12px', padding: '16px 0', borderTop: `1px solid ${r.bt}`, opacity: r.o, transform: `translateX(${r.x})`, transition: 'opacity .6s,transform .6s' }}>
                <strong style={{ fontSize: 15, fontWeight: 600 }}>{r.who}</strong>
                <span style={{ justifySelf: 'end', font: "500 11px 'JetBrains Mono',monospace", padding: '4px 8px', borderRadius: 6, background: r.bg, color: r.c }}>{r.st}</span>
                <span style={{ fontSize: 13, color: 'rgba(234,242,239,0.6)' }}>{r.what}</span>
                <span style={{ justifySelf: 'end', font: "500 11px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.5)' }}>{r.at}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* End QR */}
      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 32, padding: 'clamp(28px,4vw,48px)', borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong style={{ fontSize: 'clamp(30px,3.6vw,48px)', fontWeight: 600, letterSpacing: '-0.04em' }}>{pv.endT}</strong>
            <span style={{ fontSize: 18, color: 'var(--mu)' }}>{pv.endL}</span>
          </div>
          <div style={{ width: 132, height: 132, padding: 12, borderRadius: 20, background: '#FFFFFF', border: '1px solid var(--ln)' }}>
            <svg viewBox="0 0 21 21" style={{ width: '100%', height: '100%', display: 'block' }} shapeRendering="crispEdges"><path d={qr} fill="#0A1214" /></svg>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
