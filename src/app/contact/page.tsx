'use client'

import React, { useState } from 'react'
import { useDesign } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'

const inputStyle: React.CSSProperties = {
  height: 52, padding: '0 16px', borderRadius: 12, border: '1px solid var(--ln)',
  background: 'var(--bg)', color: 'var(--tx)', font: "400 16px 'Instrument Sans',sans-serif", outline: 'none', width: '100%',
}
const labelStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, fontWeight: 600, color: 'var(--mu)', minWidth: 0 }

export default function ContactPage() {
  const { p } = useDesign()
  const pc = p.contact

  const [sent, setSent] = useState(false)
  const [cStep, setCStep] = useState(1)
  const [cRole, setCRole] = useState<number | null>(null)
  const [cTop, setCTop] = useState<number[]>([])
  const [faq, setFaq] = useState<number | null>(null)
  const cOk = cRole != null

  const cRoutes = pc.routes.map((r: any) => ({ ...r, href: `mailto:${r.v}?subject=${encodeURIComponent('NHDB · ' + r.s)}` }))

  return (
    <main>
      <section style={{ padding: 'clamp(56px,8vw,112px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: 'clamp(40px,6vw,96px)', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pc.eyebrow}</Reveal>
            <Reveal as="h1" delay={80} style={{ margin: 0, fontSize: 'clamp(44px,5.8vw,84px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{pc.h}</Reveal>
            <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 520, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{pc.l}</Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 24 }}>
              {pc.proof.map((pr: any, i: number) => (
                <Reveal key={i} delay={i * 60} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 14, padding: '20px 0', borderTop: '1px solid var(--ln)' }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--ac2)', color: 'var(--ac)', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>✓</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <strong style={{ fontSize: 17, fontWeight: 600 }}>{pr.t}</strong>
                    <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{pr.d}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal style={{ position: 'sticky', top: 88, borderRadius: 28, background: 'var(--s1)', border: '1px solid var(--ln)', boxShadow: '0 40px 100px -60px rgba(6,30,26,0.45)', overflow: 'hidden' }}>
            {!sent ? (
              <>
                <div style={{ padding: '24px clamp(24px,3vw,36px) 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{pc.formT}</strong>
                    <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{pc.step} {cStep} {pc.of} 2</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <span style={{ height: 3, borderRadius: 2, background: 'var(--ac)' }} />
                    <span style={{ height: 3, borderRadius: 2, background: cStep === 2 ? 'var(--ac)' : 'var(--s2)', transition: 'background .4s' }} />
                  </div>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} style={{ padding: '24px clamp(24px,3vw,36px) clamp(24px,3vw,36px)', display: 'flex', flexDirection: 'column', gap: 22 }}>
                  {cStep === 1 ? (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <span style={{ fontSize: 15, fontWeight: 600 }}>{pc.q1}</span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {pc.roles.map((l: string, i: number) => {
                            const a = i === cRole
                            return (
                              <button type="button" key={i} onClick={() => setCRole(i)} style={{ minHeight: 44, padding: '0 16px', borderRadius: 12, border: `1.5px solid ${a ? 'var(--ac)' : 'var(--ln)'}`, background: a ? 'var(--ac2)' : 'transparent', color: 'var(--tx)', font: "500 15px 'Instrument Sans',sans-serif", cursor: 'pointer', transition: 'all .2s' }}>{l}</button>
                            )
                          })}
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <span style={{ fontSize: 15, fontWeight: 600 }}>{pc.q2}</span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: 8 }}>
                          {pc.topics.map((l: string, i: number) => {
                            const a = cTop.includes(i)
                            return (
                              <button type="button" key={i} onClick={() => setCTop(a ? cTop.filter(x => x !== i) : [...cTop, i])} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 48, padding: '0 14px', borderRadius: 12, border: `1.5px solid ${a ? 'var(--ac)' : 'var(--ln)'}`, background: a ? 'var(--ac2)' : 'transparent', color: 'var(--tx)', font: "500 14px 'Instrument Sans',sans-serif", textAlign: 'left', cursor: 'pointer', transition: 'all .2s' }}>
                                <span style={{ flex: 'none', width: 18, height: 18, borderRadius: 5, border: `1.5px solid ${a ? 'var(--ac)' : 'var(--ln)'}`, background: a ? 'var(--ac)' : 'transparent', color: 'var(--on)', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a ? '✓' : ''}</span>{l}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                      <button type="button" onClick={() => { if (cOk) setCStep(2) }} style={{ minHeight: 52, borderRadius: 14, border: 'none', background: cOk ? 'var(--tx)' : 'var(--s2)', color: cOk ? 'var(--bg)' : 'var(--mu)', font: "600 16px 'Instrument Sans',sans-serif", cursor: 'pointer', transition: 'all .2s' }}>{pc.next} →</button>
                    </>
                  ) : (
                    <>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 14 }}>
                        <label style={labelStyle}>{pc.first}<input required autoComplete="given-name" style={inputStyle} /></label>
                        <label style={labelStyle}>{pc.last}<input required autoComplete="family-name" style={inputStyle} /></label>
                      </div>
                      <label style={labelStyle}>{pc.email}<input required type="email" autoComplete="email" style={inputStyle} /></label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 14 }}>
                        <label style={labelStyle}>{pc.org}<input required autoComplete="organization" style={inputStyle} /></label>
                        <label style={labelStyle}>{pc.country}
                          <select style={{ ...inputStyle, appearance: 'auto' }}>
                            {pc.countries.map((c: string, i: number) => <option key={i}>{c}</option>)}
                          </select>
                        </label>
                      </div>
                      <label style={labelStyle}>{pc.msg}<textarea rows={4} placeholder={pc.msgPh} style={{ ...inputStyle, height: 'auto', minHeight: 120, padding: '14px 16px', resize: 'vertical', lineHeight: 1.5 }} /></label>
                      <div style={{ display: 'flex', gap: 10 }}>
                        <button type="button" onClick={() => setCStep(1)} style={{ minHeight: 52, padding: '0 20px', borderRadius: 14, border: '1px solid var(--ln)', background: 'transparent', color: 'var(--tx)', font: "600 16px 'Instrument Sans',sans-serif", cursor: 'pointer' }}>{pc.back}</button>
                        <button type="submit" style={{ flex: 1, minHeight: 52, borderRadius: 14, border: 'none', background: 'var(--ac)', color: 'var(--on)', font: "600 16px 'Instrument Sans',sans-serif", cursor: 'pointer' }}>{pc.send}</button>
                      </div>
                      <span style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--mu)' }}>{pc.legal}</span>
                    </>
                  )}
                </form>
              </>
            ) : (
              <div style={{ padding: 'clamp(28px,4vw,48px)', minHeight: 520, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
                <span style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--ac)', color: 'var(--on)', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>
                <strong style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.03em' }}>{pc.sentT}</strong>
                <span style={{ fontSize: 17, color: 'var(--mu)' }}>{pc.sentL}</span>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {pc.sentSteps.map((s: string, i: number) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr', gap: 12, padding: '14px 0', borderTop: '1px solid var(--ln)', fontSize: 15, lineHeight: 1.5 }}>
                      <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{'0' + (i + 1)}</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => { setSent(false); setCStep(1); setCRole(null); setCTop([]) }} style={{ alignSelf: 'flex-start', minHeight: 44, padding: '0 18px', borderRadius: 999, border: '1px solid var(--ln)', background: 'transparent', color: 'var(--tx)', font: "600 14px 'Instrument Sans',sans-serif", cursor: 'pointer' }}>{pc.again}</button>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Other routes */}
      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="h2" style={{ margin: 0, fontSize: 'clamp(30px,3.6vw,48px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 600 }}>{pc.routeT}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 16 }}>
            {cRoutes.map((r: any, i: number) => (
              <Reveal as="a" key={i} delay={i * 50} {...{ href: r.href }} className="nhdb-route-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28, minHeight: 240, padding: 26, borderRadius: 24, background: 'var(--s1)', border: '1px solid var(--ln)', color: 'var(--tx)' }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{r.k}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <strong style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>{r.t}</strong>
                  <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>{r.d}</span>
                </div>
                <span style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14, fontWeight: 600, paddingTop: 16, borderTop: '1px solid var(--ln)' }}>
                  <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.v}</span><span>→</span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'start' }}>
          <Reveal as="h2" style={{ flex: '1 1 300px', margin: 0, fontSize: 'clamp(30px,3.6vw,48px)', lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 600 }}>{pc.faqT}</Reveal>
          <div style={{ flex: '2 1 520px', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            {pc.faq.map((f: any, i: number) => {
              const o = faq === i
              return (
                <div key={i} style={{ borderTop: '1px solid var(--ln)' }}>
                  <button onClick={() => setFaq(o ? null : i)} style={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '24px 0', fontSize: 19, fontWeight: 600, letterSpacing: '-0.01em' }}>
                    {f.q}
                    <span style={{ flex: 'none', width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--ln)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, transform: `rotate(${o ? '45deg' : '0deg'})`, transition: 'transform .3s' }}>+</span>
                  </button>
                  <div style={{ display: 'grid', gridTemplateRows: o ? '1fr' : '0fr', transition: 'grid-template-rows .35s ease' }}>
                    <div style={{ overflow: 'hidden' }}>
                      <p style={{ margin: '0 0 24px', maxWidth: 680, fontSize: 16, lineHeight: 1.6, color: 'var(--mu)' }}>{f.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
