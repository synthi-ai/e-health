'use client'

import React from 'react'
import Link from 'next/link'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'

const RI: [string, string][] = [
  ['1584169417032-d34e8d805e8b', 'İsmail Enes Ayhan'],
  ['1558494949-ef010cbdcc31', 'Taylor Vick'],
  ['1576671081741-c538eafccfff', 'National Cancer Institute'],
  ['1506399558188-acca6f8cbf41', 'imgix'],
  ['1579165466949-3180a3d056d5', 'CDC'],
  ['1759593047536-5258c3c6a527', 'Amari Shutters'],
]

export default function ResearchPage() {
  const { p, tick: k, go } = useDesign()
  const pr = p.research

  const rStory = pr.story.map((s: any, i: number) => ({ ...s, img: RI[s.img % RI.length][0], cr: RI[s.img % RI.length][1], n: '0' + (i + 1), dir: i % 2 ? 'row-reverse' : 'row' }))
  const rTiers = pr.tiers.map((x: any, i: number) => ({ ...x, b: i === k % 3 ? 'var(--ac)' : 'var(--ln)', bars: [0, 1, 2].map(j => j < 3 - i ? 'var(--ac)' : 'var(--s2)') }))
  const rFlow = (k * 28) + 'px'
  const rCat = pr.cat.map((r: any) => {
    const o = /Ouvert|Open/.test(r[3]); const prep = /prépar|prepar/i.test(r[3])
    return { n: r[0], p: r[1], f: r[2], a: r[3], bg: o ? 'var(--ac2)' : 'var(--s2)', c: o ? 'var(--ac)' : prep ? 'var(--mu)' : 'var(--tx)' }
  })
  const rPath = pr.path.map((pp: any, i: number) => { const c = k % (pr.path.length + 1); return { ...pp, dot: i <= c ? 'var(--ac)' : 'var(--bg)', line: i < c ? 'var(--ac)' : 'var(--ln)' } })

  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pr.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 1100, fontSize: 'clamp(46px,7.4vw,112px)', lineHeight: 0.95, letterSpacing: '-0.055em', fontWeight: 600, textWrap: 'balance' }}>{pr.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 720, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{pr.l}</Reveal>
          <Reveal delay={240} style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link href="/contact" onClick={go('contact')} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, background: 'var(--ac)', color: 'var(--on)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{pr.a}</Link>
            <a href="#rcharter" onClick={go('research', { anchor: 'rcharter' })} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, border: '1px solid var(--ln)', color: 'var(--tx)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{pr.b}</a>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: 'clamp(72px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'clamp(72px,10vw,140px)' }}>
          {rStory.map((s: any, i: number) => (
            <Reveal key={i} style={{ display: 'flex', flexWrap: 'wrap', flexDirection: s.dir, gap: 'clamp(32px,5vw,80px)', alignItems: 'center' }}>
              <div style={{ flex: '1 1 440px', minWidth: 0, height: 'clamp(320px,38vw,520px)', borderRadius: 28, overflow: 'hidden', background: 'var(--s2)' }}>
                <ImageSlot src={UI(s.img)} credit={`${s.cr} / Unsplash`} alt={s.t} />
              </div>
              <div style={{ flex: '1 1 380px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{s.n} · {s.k}</span>
                <strong style={{ fontSize: 'clamp(30px,3.6vw,52px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.02, textWrap: 'balance' }}>{s.t}</strong>
                <span style={{ fontSize: 19, lineHeight: 1.55, color: 'var(--mu)', textWrap: 'pretty' }}>{s.d}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Storage tiers */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pr.storeT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pr.storeH}</Reveal>
          <Reveal style={{ marginTop: 12, borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 'clamp(20px,3vw,40px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 16 }}>
            {rTiers.map((x: any, i: number) => (
              <div key={i} style={{ borderRadius: 22, padding: 24, display: 'flex', flexDirection: 'column', gap: 14, background: 'var(--bg)', border: `1px solid ${x.b}`, transition: 'border-color .6s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{x.k}</span>
                  <span style={{ display: 'flex', gap: 4 }}>{x.bars.map((b: string, j: number) => <span key={j} style={{ width: 18, height: 6, borderRadius: 2, background: b }} />)}</span>
                </div>
                <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{x.t}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{x.d}</span>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)', paddingTop: 12, borderTop: '1px solid var(--ln)' }}>{x.s}</span>
              </div>
            ))}
            <div style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, paddingTop: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 600, padding: '10px 16px', borderRadius: 999, border: '1px solid var(--ln)' }}>{pr.sites[0]}</span>
              <span style={{ flex: '1 1 80px', height: 2, minWidth: 60, background: 'repeating-linear-gradient(90deg,var(--ac) 0 8px,transparent 8px 14px)', backgroundPosition: `${rFlow} 0`, transition: 'background-position 1.8s linear' }} />
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>AES-256 · TLS 1.3</span>
              <span style={{ flex: '1 1 80px', height: 2, minWidth: 60, background: 'repeating-linear-gradient(90deg,var(--ac) 0 8px,transparent 8px 14px)', backgroundPosition: `${rFlow} 0`, transition: 'background-position 1.8s linear' }} />
              <span style={{ fontSize: 14, fontWeight: 600, padding: '10px 16px', borderRadius: 999, border: '1px solid var(--ln)' }}>{pr.sites[1]}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Catalog */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pr.catT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pr.catH}</Reveal>
          <Reveal style={{ marginTop: 12, borderRadius: 28, border: '1px solid var(--ln)', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 12, padding: '16px 24px', background: 'var(--s1)', font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>
              {pr.catCols.map((c: string, i: number) => <span key={i}>{c}</span>)}
            </div>
            {rCat.map((r: any, i: number) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 12, padding: '18px 24px', borderTop: '1px solid var(--ln)', fontSize: 15, alignItems: 'center' }}>
                <strong style={{ fontWeight: 600 }}>{r.n}</strong>
                <span style={{ color: 'var(--mu)' }}>{r.p}</span>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace" }}>{r.f}</span>
                <span style={{ justifySelf: 'start', font: "500 12px 'JetBrains Mono',monospace", padding: '5px 10px', borderRadius: 999, background: r.bg, color: r.c }}>{r.a}</span>
              </div>
            ))}
          </Reveal>
          <span style={{ fontSize: 13, color: 'var(--mu)' }}>{pr.catNote}</span>
        </div>
      </section>

      {/* Cases */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pr.casesT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pr.casesH}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', gap: 1, background: 'var(--ln)', border: '1px solid var(--ln)', borderRadius: 28, overflow: 'hidden', marginTop: 12 }}>
            {pr.cases.map((c: any, i: number) => (
              <Reveal key={i} delay={i * 50} style={{ background: 'var(--bg)', padding: 32, minHeight: 240, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{c.k}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <strong style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>{c.t}</strong>
                  <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--mu)' }}>{c.d}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Path */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pr.pathT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pr.pathH}</Reveal>
          <Reveal style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: 24 }}>
            {rPath.map((pp: any, i: number) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ flex: 'none', width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--ac)', background: pp.dot, transition: 'background .5s' }} />
                  <span style={{ flex: 1, height: 2, background: pp.line, transition: 'background .5s' }} />
                </div>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pp.w}</span>
                <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{pp.t}</strong>
                <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>{pp.d}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Charter */}
      <section id="rcharter" style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pr.rulesT}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '40px 48px' }}>
            {pr.rules.map((r: any, i: number) => (
              <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 24, borderTop: '1px solid var(--tx)' }}>
                <strong style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>{r.t}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--mu)' }}>{r.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
