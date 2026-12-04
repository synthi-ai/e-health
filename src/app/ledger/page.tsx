'use client'

import React, { useState } from 'react'
import { useDesign } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { LedgerNetwork } from '@/components/viz/LedgerNetwork'

export default function LedgerPage() {
  const { p, tick: k, fr, go } = useDesign()
  const lg = p.ledger

  // Transaction swimlane state.
  const [txB, setTxB] = useState<number | null>(null)
  const [txK, setTxK] = useState(0)
  const txI = txB != null ? (txB + Math.floor((k - txK) / 2)) % 6 : Math.floor(k / 2) % 6

  const roleI = Math.floor(k / 2) % 3
  const seqI = k % (lg.seq.length + 2)

  const lgDuo = lg.duo.map((d: any, i: number) =>
    i === 0
      ? { ...d, bg: '#0A1513', c: '#EAF2EF', ac: '#3DDBB0', ln: 'rgba(255,255,255,0.1)' }
      : { ...d, bg: 'var(--s1)', c: 'var(--tx)', ac: 'var(--ac)', ln: 'var(--ln)' })

  const netA = Math.floor(k / 1) % 5
  const lgOrgs = lg.orgs.map((o: any, i: number) => ({ ...o, op: i === netA ? 1 : 0.5 }))

  const lgLanes = lg.lanes.map((n: string, li: number) => ({
    n,
    cells: lg.tx.map((s: any, si: number) => {
      const here = s.lane === li, a = si === txI, done = si < txI
      return {
        n: here ? si + 1 : '', s: here ? (a ? 36 : 26) : 0,
        bg: here && (a || done) ? 'var(--ac)' : here ? 'var(--bg)' : 'transparent',
        b: here ? 'var(--ac)' : 'transparent', sh: a && here ? '0 0 0 8px var(--ac2)' : 'none',
        line: si <= txI ? 'var(--ac2)' : 'transparent',
      }
    }),
  }))

  const lgTx = lg.tx.map((s: any, i: number) => {
    const a = i === txI
    return { ...s, i: '0' + (i + 1), bg: a ? 'var(--ac2)' : 'var(--bg)', b: a ? 'var(--ac)' : 'var(--ln)', kc: a ? 'var(--ac)' : 'var(--mu)', idx: i }
  })

  const RS = fr ? ['Émet l’attestation', 'Présente une preuve', 'Vérifie la preuve'] : ['Issues the credential', 'Presents a proof', 'Verifies the proof']
  const lgRoles = lg.roles.map((r: any, i: number) => {
    const a = i === roleI
    return { ...r, i: '0' + (i + 1), s: RS[i], b: a ? 'var(--ac)' : 'var(--ln)', y: a ? '-6px' : '0', sc: 'var(--ac)', so: a ? 1 : 0.3 }
  })
  const lgZkA = lg.zkA.map((t: string, i: number) => ({ t, o: i <= (k % 4) - 1 ? 1 : 0.25 }))

  const lgActors = lg.actors.map((n: string, i: number) => {
    const s = lg.seq[Math.min(seqI, lg.seq.length - 1)] || {}
    const a = seqI < lg.seq.length && (s.f === i || s.t === i)
    return { n, bg: a ? 'var(--ac)' : 'var(--bg)', c: a ? 'var(--on)' : 'var(--tx)' }
  })

  const lgSeq = lg.seq.map((s: any, i: number) => {
    const n = lg.actors.length, cw = 100 / n
    const a = Math.min(s.f, s.t), b = Math.max(s.f, s.t), right = s.t > s.f
    const on = i <= seqI, cur = i === seqI
    const l = a * cw + cw / 2, w = (b - a) * cw
    const mid = l + w / 2, edge = mid < 30 ? 'l' : mid > 70 ? 'r' : 'c'
    return {
      m: s.m, n: '0' + (i + 1), l: l + '%', w: w + '%',
      tl: (edge === 'r' ? Math.max(0, l + w - Math.max(w, 34)) : edge === 'l' ? l : mid) + '%',
      ta: edge === 'c' ? 'center' : edge === 'r' ? 'right' : 'left',
      tx: edge === 'c' ? 'translateX(-50%)' : 'none', tw: Math.max(w, 34) + '%',
      ah: (right ? `calc(${l + w}% - 9px)` : l + '%'),
      bl: right ? `9px solid ${cur ? 'var(--ac)' : 'var(--mu)'}` : '0 solid transparent',
      br: right ? '0 solid transparent' : `9px solid ${cur ? 'var(--ac)' : 'var(--mu)'}`,
      c: cur ? 'var(--ac)' : 'var(--mu)', o: on ? 1 : 0.18,
    }
  })

  const dark = { background: '#0A1513', color: '#EAF2EF' } as React.CSSProperties

  return (
    <main>
      {/* Hero + duo */}
      <section style={{ padding: 'clamp(56px,8vw,112px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 1100, fontSize: 'clamp(46px,7.4vw,112px)', lineHeight: 0.95, letterSpacing: '-0.055em', fontWeight: 600, textWrap: 'balance' }}>{lg.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 760, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{lg.l}</Reveal>
          <Reveal delay={240} style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#lseq" onClick={go('ledger', { anchor: 'lseq' })} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, background: 'var(--ac)', color: 'var(--on)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{lg.a}</a>
            <a href="#lus" onClick={go('ledger', { anchor: 'lus' })} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, border: '1px solid var(--ln)', color: 'var(--tx)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{lg.b}</a>
          </Reveal>
          <Reveal style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,460px),1fr))', gap: 20 }}>
            {lgDuo.map((d: any, i: number) => (
              <div key={i} style={{ borderRadius: 32, padding: 'clamp(28px,3.5vw,44px)', background: d.bg, color: d.c, border: '1px solid var(--ln)', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 420 }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: d.ac }}>{d.k}</span>
                <strong style={{ fontSize: 'clamp(30px,3.4vw,44px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.02 }}>{d.t}</strong>
                <span style={{ fontSize: 17, lineHeight: 1.55, opacity: 0.8 }}>{d.d}</span>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
                  {d.pts.map((pt: string, j: number) => (
                    <span key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderTop: `1px solid ${d.ln}`, fontSize: 15, fontWeight: 500 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: d.ac }} />{pt}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Network */}
      <section style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.netT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.netH}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 680, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{lg.netL}</Reveal>
          <Reveal style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'stretch' }}>
            <div style={{ flex: '2 1 560px', minWidth: 0 }}><LedgerNetwork orgs={lg.orgs} /></div>
            <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {lgOrgs.map((o: any, i: number) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 14, alignItems: 'center', padding: '16px 0', borderTop: '1px solid var(--ln)', opacity: o.op, transition: 'opacity .5s' }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{o.k}</span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <strong style={{ fontSize: 18, fontWeight: 600 }}>{o.n}</strong>
                    <span style={{ fontSize: 14, color: 'var(--mu)' }}>{o.r}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Transaction swimlanes */}
      <section id="ltx" style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.txT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.txH}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 680, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{lg.txL}</Reveal>
          <Reveal style={{ marginTop: 12, borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 'clamp(20px,3vw,36px)', overflowX: 'auto' }}>
            <div style={{ minWidth: 720, display: 'grid', gridTemplateColumns: '140px repeat(6,minmax(0,1fr))' }}>
              {lgLanes.map((l: any, li: number) => (
                <React.Fragment key={li}>
                  <span style={{ display: 'flex', alignItems: 'center', height: 72, borderTop: '1px solid var(--ln)', font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{l.n}</span>
                  {l.cells.map((c: any, ci: number) => (
                    <span key={ci} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 72, borderTop: '1px solid var(--ln)' }}>
                      <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: c.line, transition: 'background .5s' }} />
                      <span style={{ position: 'relative', width: c.s, height: c.s, borderRadius: '50%', background: c.bg, border: `2px solid ${c.b}`, color: 'var(--on)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: "600 13px 'JetBrains Mono',monospace", transition: 'all .5s cubic-bezier(.16,1,.3,1)', boxShadow: c.sh }}>{c.n}</span>
                    </span>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,190px),1fr))', gap: 12 }}>
            {lgTx.map((s: any) => (
              <button key={s.idx} onClick={() => { setTxB(s.idx); setTxK(k) }} style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', borderRadius: 22, padding: 20, display: 'flex', flexDirection: 'column', gap: 10, background: s.bg, border: `1px solid ${s.b}`, transition: 'all .5s' }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: s.kc }}>{s.i} · {s.k}</span>
                <strong style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' }}>{s.t}</strong>
                <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>{s.d}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.chT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.chH}</Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
            {lg.chans.map((c: any, i: number) => (
              <Reveal key={i} delay={i * 50} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: '12px 32px', padding: '28px 0', borderTop: '1px solid var(--ln)' }}>
                <span style={{ font: "600 18px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{c.n}</span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <strong style={{ fontSize: 17, fontWeight: 600 }}>{c.d}</strong>
                  <span style={{ fontSize: 14, color: 'var(--mu)' }}>{c.m}</span>
                </span>
                <span style={{ display: 'flex', gap: 10, fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>
                  <span style={{ flex: 'none', marginTop: 4, width: 12, height: 12, borderRadius: 3, border: '1.5px solid var(--ac)', background: 'repeating-linear-gradient(45deg,var(--ac2) 0 2px,transparent 2px 4px)' }} />{c.p}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Smart contracts */}
      <section style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.ccT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.ccH}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 16, marginTop: 12 }}>
            {lg.ccs.map((c: any, i: number) => (
              <Reveal key={i} delay={i * 50} style={{ borderRadius: 24, ...dark, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ display: 'flex', gap: 6 }}>
                  {[0, 1, 2].map(j => <span key={j} style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.18)' }} />)}
                </span>
                <strong style={{ font: "600 16px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>{c.n}</strong>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {c.f.map((f: string, j: number) => (
                    <span key={j} style={{ font: "400 13px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.85)', overflowWrap: 'anywhere' }}>› {f}</span>
                  ))}
                </div>
                <span style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: 14, lineHeight: 1.5 }}>{c.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Indy + ZK */}
      <section id="lindy" style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.indyT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.indyH}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 680, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{lg.indyL}</Reveal>
          <Reveal style={{ marginTop: 12, borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 'clamp(24px,4vw,56px)', display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 16 }}>
              {lgRoles.map((r: any, i: number) => (
                <div key={i} style={{ position: 'relative', borderRadius: 24, padding: 24, display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--bg)', border: `1.5px solid ${r.b}`, transform: `translateY(${r.y})`, transition: 'all .6s cubic-bezier(.16,1,.3,1)' }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{r.i} · {r.k}</span>
                  <strong style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>{r.n}</strong>
                  <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{r.d}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, font: "500 12px 'JetBrains Mono',monospace", color: r.sc, opacity: r.so, transition: 'opacity .5s' }}><span style={{ width: 16, height: 2, background: 'currentColor' }} />{r.s}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, paddingTop: 24, borderTop: '1px dashed var(--ln)' }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)', marginRight: 6 }}>{lg.ledgerBox}</span>
              {lg.ledgerItems.map((x: string, i: number) => (
                <span key={i} style={{ fontSize: 13, fontWeight: 600, padding: '8px 12px', borderRadius: 10, background: 'var(--ac2)', color: 'var(--ac)' }}>{x}</span>
              ))}
            </div>
          </Reveal>

          <Reveal style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 20 }}>
            <div style={{ borderRadius: 28, ...dark, padding: 'clamp(24px,3vw,36px)', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>{lg.zkT}</span>
              <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{lg.zkQ}</strong>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {lgZkA.map((z: any, i: number) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, padding: '10px 12px', borderRadius: 12, background: 'rgba(61,219,176,0.12)', opacity: z.o, transition: 'opacity .5s' }}><span style={{ color: '#3DDBB0' }}>✓</span>{z.t}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {lg.zkH.map((z: string, i: number) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, padding: '10px 12px', borderRadius: 12, border: '1px dashed rgba(255,255,255,0.18)', color: 'rgba(234,242,239,0.55)' }}><span style={{ width: 44, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.16)' }} />{z}</span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ borderRadius: 28, border: '1px solid var(--ln)', padding: 'clamp(24px,3vw,36px)', display: 'flex', flexDirection: 'column' }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)', paddingBottom: 12 }}>{lg.credsT}</span>
              {lg.creds.map((c: any, i: number) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,140px),1fr))', gap: '4px 16px', padding: '14px 0', borderTop: '1px solid var(--ln)', fontSize: 14 }}>
                  <strong style={{ fontWeight: 600 }}>{c.c}</strong>
                  <span style={{ color: 'var(--mu)' }}>{c.i}</span>
                  <span style={{ color: 'var(--mu)' }}>→ {c.h}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sequence diagram */}
      <section id="lseq" style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.seqT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.seqH}</Reveal>
          <Reveal style={{ marginTop: 12, borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 'clamp(20px,3vw,36px)', overflowX: 'auto' }}>
            <div style={{ minWidth: 760, position: 'relative' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,minmax(0,1fr))', gap: 8 }}>
                {lgActors.map((a: any, i: number) => (
                  <span key={i} style={{ justifySelf: 'center', padding: '10px 14px', borderRadius: 12, background: a.bg, color: a.c, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', transition: 'all .4s' }}>{a.n}</span>
                ))}
              </div>
              <div style={{ position: 'relative', marginTop: 12 }}>
                <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(6,minmax(0,1fr))', pointerEvents: 'none' }}>
                  {lgActors.map((_: any, i: number) => <span key={i} style={{ justifySelf: 'center', width: 0, borderLeft: '1.5px dashed var(--ln)' }} />)}
                </div>
                {lgSeq.map((s: any, i: number) => (
                  <div key={i} style={{ position: 'relative', height: 78, opacity: s.o, transition: 'opacity .5s' }}>
                    <span style={{ position: 'absolute', left: s.l, width: s.w, top: 48, height: 2, background: s.c, transition: 'background .5s' }} />
                    <span style={{ position: 'absolute', left: s.ah, top: 43, width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: s.bl, borderRight: s.br }} />
                    <span style={{ position: 'absolute', left: s.tl, top: 0, maxWidth: s.tw, fontSize: 13, fontWeight: 600, lineHeight: 1.3, whiteSpace: 'normal', padding: '0 8px', textAlign: s.ta, transform: s.tx }}>{s.m}</span>
                    <span style={{ position: 'absolute', left: 0, top: 40, font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{s.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* User stories */}
      <section id="lus" style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.usT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{lg.usH}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: 16, marginTop: 12 }}>
            {lg.us.map((u: any, i: number) => (
              <Reveal as="article" key={i} delay={i * 50} style={{ borderRadius: 24, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ margin: 0, fontSize: 19, lineHeight: 1.45, letterSpacing: '-0.01em', textWrap: 'pretty' }}>
                  <span style={{ color: 'var(--mu)' }}>{lg.usAs} </span>
                  <strong style={{ fontWeight: 600, color: 'var(--ac)' }}>{u.r}</strong>
                  <span style={{ color: 'var(--mu)' }}>, {lg.usWant} </span>
                  <span style={{ fontWeight: 600 }}>{u.w}</span>
                  <span style={{ color: 'var(--mu)' }}> {lg.usSo} </span>
                  <span>{u.b}</span>
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'auto', paddingTop: 16, borderTop: '1px solid var(--ln)' }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{lg.usAc}</span>
                  {u.ac.map((a: string, j: number) => (
                    <span key={j} style={{ display: 'flex', gap: 10, fontSize: 14, lineHeight: 1.45 }}>
                      <span style={{ flex: 'none', width: 16, height: 16, marginTop: 2, borderRadius: 5, background: 'var(--ac)', color: 'var(--on)', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>{a}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section style={{ padding: 'clamp(96px,12vw,170px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{lg.specT}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: '32px 40px' }}>
            {lg.specs.map((s: any, i: number) => (
              <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 22, borderTop: '1px solid var(--tx)' }}>
                <strong style={{ fontSize: 'clamp(36px,4vw,52px)', fontWeight: 600, letterSpacing: '-0.04em' }}>{s.v}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{s.l}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
