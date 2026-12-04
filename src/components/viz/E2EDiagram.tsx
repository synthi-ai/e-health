'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useDesign } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'

type Rect = [number, number, number, number]

const N: Record<string, Rect> = {
  hos: [40, 40, 170, 80], lab: [40, 150, 170, 80], pha: [40, 260, 170, 80],
  ins: [40, 370, 170, 80], pat: [40, 480, 170, 80], gw: [290, 140, 160, 340],
  sanus: [520, 40, 200, 130], iam: [520, 235, 200, 130], vc: [520, 430, 200, 130],
  core: [790, 40, 190, 130], min: [790, 235, 190, 110], fab: [790, 410, 190, 170],
}

const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

function route(a: string, b: string): { d: string; len: number } {
  const [ax, ay, aw, ah] = N[a]
  const [bx, by, bw, bh] = N[b]
  if (bx >= ax + aw) {
    const sy = cl(by + bh / 2, ay + 16, ay + ah - 16)
    const ty = cl(sy, by + 16, by + bh - 16)
    const mx = (ax + aw + bx) / 2
    return { d: `M${ax + aw} ${sy} H${mx} V${ty} H${bx}`, len: (bx - ax - aw) + Math.abs(ty - sy) }
  }
  if (bx + bw <= ax) {
    const sy = cl(by + bh / 2, ay + 16, ay + ah - 16)
    const ty = cl(sy, by + 16, by + bh - 16)
    const mx = (ax + bx + bw) / 2
    return { d: `M${ax} ${sy} H${mx} V${ty} H${bx + bw}`, len: (ax - bx - bw) + Math.abs(ty - sy) }
  }
  const x = ax + aw / 2
  return by > ay
    ? { d: `M${x} ${ay + ah} V${by}`, len: by - ay - ah }
    : { d: `M${x} ${ay} V${by + bh}`, len: ay - by - bh }
}

export function E2EDiagram({ id }: { id?: string }) {
  const { tick: k, fr } = useDesign()
  const [sel, setSel] = useState<number | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  // Scale the isometric stage to fit its container, exactly like the reference.
  useEffect(() => {
    const fit = () => {
      const s = stageRef.current
      if (!s || !s.parentElement) return
      const w = s.parentElement.clientWidth
      s.style.transform = `scale(${Math.min(1.05, Math.max(0.42, w / 1240))})`
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const LB: Record<string, [string, string, string]> = fr
    ? {
        hos: ['SOURCE', 'Hôpitaux', 'DPI, admissions'], lab: ['SOURCE', 'Laboratoires', 'SIL, résultats'],
        pha: ['SOURCE', 'Pharmacies', 'Dispensation'], ins: ['SOURCE', 'Assureurs', 'Tiers payant'],
        pat: ['VITALIS', 'Patients', 'App mobile'], gw: ['API', 'Passerelle d’interopérabilité', 'HL7 FHIR · OpenHIE · OAuth2'],
        sanus: ['SANUS', 'Dossier patient partagé', 'Historique consolidé'], iam: ['IDENTITÉ', 'Identité et consentements', 'Index patient national'],
        vc: ['VERICARE', 'Preuves et vérification', 'Empreintes, QR, diplômes'], core: ['CORE', 'Analytique', 'Données anonymisées'],
        min: ['PILOTAGE', 'Ministère', 'Tableaux de bord'], fab: ['LEDGER', 'Hyperledger Fabric', 'Pairs, ordonnanceurs, chaincode'],
      }
    : {
        hos: ['SOURCE', 'Hospitals', 'EHR, admissions'], lab: ['SOURCE', 'Laboratories', 'LIS, results'],
        pha: ['SOURCE', 'Pharmacies', 'Dispensing'], ins: ['SOURCE', 'Insurers', 'Third-party payment'],
        pat: ['VITALIS', 'Patients', 'Mobile app'], gw: ['API', 'Interoperability gateway', 'HL7 FHIR · OpenHIE · OAuth2'],
        sanus: ['SANUS', 'Shared patient record', 'Consolidated history'], iam: ['IDENTITY', 'Identity and consent', 'National patient index'],
        vc: ['VERICARE', 'Proof and verification', 'Hashes, QR, credentials'], core: ['CORE', 'Analytics', 'De-identified data'],
        min: ['OVERSIGHT', 'Ministry', 'Dashboards'], fab: ['LEDGER', 'Hyperledger Fabric', 'Peers, orderers, chaincode'],
      }

  type Flow = { n: string; s: [string, string][]; t: string[] }
  const F: Flow[] = fr
    ? [
        { n: 'Consultation', s: [['hos', 'gw'], ['gw', 'sanus'], ['sanus', 'iam'], ['iam', 'gw'], ['gw', 'pat']], t: ['Le médecin ouvre le dossier via la passerelle FHIR.', 'SANUS renvoie l’historique consolidé.', 'Le consentement du patient est vérifié.', 'Le compte rendu arrive dans VITALIS.'] },
        { n: 'Prescription', s: [['hos', 'gw'], ['gw', 'vc'], ['vc', 'fab'], ['pha', 'gw']], t: ['L’ordonnance est signée à l’hôpital.', 'VeriCare calcule son empreinte.', 'L’empreinte est ancrée sur Hyperledger Fabric.', 'La pharmacie la vérifie en un scan.'] },
        { n: 'Résultat de laboratoire', s: [['lab', 'gw'], ['gw', 'sanus'], ['gw', 'pat']], t: ['Le laboratoire publie le résultat au format HL7 FHIR.', 'Le résultat rejoint le dossier SANUS.', 'Le patient est notifié dans VITALIS.'] },
        { n: 'Remboursement', s: [['ins', 'gw'], ['gw', 'vc'], ['vc', 'fab']], t: ['L’assureur reçoit la demande.', 'VeriCare confirme que l’acte a bien eu lieu.', 'La preuve est lue sur le registre, sans donnée médicale.'] },
        { n: 'Santé publique', s: [['sanus', 'core'], ['core', 'min']], t: ['Les données sont anonymisées et agrégées.', 'CORE calcule les indicateurs.', 'Le ministère suit la situation sanitaire.'] },
      ]
    : [
        { n: 'Consultation', s: [['hos', 'gw'], ['gw', 'sanus'], ['sanus', 'iam'], ['iam', 'gw'], ['gw', 'pat']], t: ['The doctor opens the record through the FHIR gateway.', 'SANUS returns the consolidated history.', 'Patient consent is checked.', 'The visit summary lands in VITALIS.'] },
        { n: 'Prescription', s: [['hos', 'gw'], ['gw', 'vc'], ['vc', 'fab'], ['pha', 'gw']], t: ['The prescription is signed at the hospital.', 'VeriCare computes its hash.', 'The hash is anchored on Hyperledger Fabric.', 'The pharmacy verifies it with one scan.'] },
        { n: 'Lab result', s: [['lab', 'gw'], ['gw', 'sanus'], ['gw', 'pat']], t: ['The lab publishes the result as HL7 FHIR.', 'The result joins the SANUS record.', 'The patient is notified in VITALIS.'] },
        { n: 'Claim', s: [['ins', 'gw'], ['gw', 'vc'], ['vc', 'fab']], t: ['The insurer receives the claim.', 'VeriCare confirms the care actually happened.', 'The proof is read from the ledger, with no medical data.'] },
        { n: 'Public health', s: [['sanus', 'core'], ['core', 'min']], t: ['Data is de-identified and aggregated.', 'CORE computes the indicators.', 'The ministry follows the health situation.'] },
      ]

  const auto = Math.floor(k / 5) % F.length
  const cur = sel != null ? sel : auto
  const f = F[cur]
  const on = new Set(f.s.flat())
  const segs = new Set(f.s.map(p => p.join('>')))
  const all: string[] = []
  F.forEach(x => x.s.forEach(p => { const key = p.join('>'); if (!all.includes(key)) all.push(key) }))
  const stepIdx = ((k % 5) * f.t.length / 5) | 0

  const txt = fr
    ? { eyebrow: 'Architecture de bout en bout', h: 'Chaque donnée suit un chemin connu, vérifié et tracé.', l: 'Sources, passerelle d’interopérabilité, cœur NHDB, registre Hyperledger Fabric : choisissez un flux pour suivre son trajet complet.' }
    : { eyebrow: 'End-to-end architecture', h: 'Every piece of data follows a known, verified, traced path.', l: 'Sources, interoperability gateway, NHDB core, Hyperledger Fabric ledger: pick a flow and follow its full journey.' }

  const cols = (fr ? ['Sources', 'Interopérabilité', 'Cœur NHDB', 'Preuve et pilotage'] : ['Sources', 'Interoperability', 'NHDB core', 'Proof and oversight'])
    .map((l, i) => ({ l, x: [40, 290, 520, 790][i] }))

  const nodes = Object.keys(N).map(nid => {
    const [x, y, w, hh] = N[nid]; const a = on.has(nid); const L = LB[nid]
    return {
      x, y, w, h: hh, tag: L[0], l: L[1], s: L[2],
      bg: a ? 'var(--s1)' : 'var(--bg)', b: a ? 'var(--ac)' : 'var(--ln)', tc: a ? 'var(--ac)' : 'var(--mu)',
      s1: a ? 'var(--ac)' : 'var(--s2)', s2: a ? 'var(--ac2)' : 'var(--ln)',
    }
  })

  const links = all.map(key => {
    const [a, b] = key.split('>'); const r = route(a, b); const act = segs.has(key)
    return { d: r.d, c: act ? 'var(--ac)' : 'var(--mu)', w: act ? 3 : 1.5, o: act ? 1 : 0.35, da: act ? '0' : '4 6' }
  })

  const pk = f.s.flatMap((p, i) => {
    const r = route(p[0], p[1]); const dur = Math.max(1.2, r.len / 120)
    return [0, 0.5].map(o => ({ d: r.d, dur: dur.toFixed(2) + 's', b: (i * 0.35 + o * dur).toFixed(2) + 's' }))
  })

  const steps = f.t.map((t, i) => ({ t, i: '0' + (i + 1), o: i === stepIdx ? 1 : 0.5, w: i === stepIdx ? 28 : 10 }))

  const tabs = F.map((x, i) => {
    const a = i === cur
    return { n: x.n, bg: a ? 'var(--tx)' : 'transparent', c: a ? 'var(--bg)' : 'var(--tx)', b: a ? 'var(--tx)' : 'var(--ln)', i }
  })

  return (
    <section id={id} style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{txt.eyebrow}</Reveal>
        <Reveal as="h2" style={{ margin: 0, maxWidth: 900, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{txt.h}</Reveal>
        <Reveal as="p" style={{ margin: 0, maxWidth: 660, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{txt.l}</Reveal>

        <Reveal style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {tabs.map(ft => (
            <button key={ft.i} onClick={() => setSel(ft.i)} style={{ minHeight: 44, padding: '0 18px', borderRadius: 999, border: `1px solid ${ft.b}`, background: ft.bg, color: ft.c, font: '600 15px inherit', cursor: 'pointer', transition: 'all .3s' }}>{ft.n}</button>
          ))}
        </Reveal>

        <Reveal style={{ position: 'relative', height: 'clamp(440px,52vw,680px)', borderRadius: 32, overflow: 'hidden', border: '1px solid var(--ln)', background: 'radial-gradient(ellipse at 55% 45%,var(--ac2) 0%,var(--bg) 70%)' }}>
          <div style={{ position: 'absolute', left: 24, top: 20, zIndex: 3, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="nhdb-pulse" style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--ac)' }} />
            <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--tx)' }}>{f.n}</span>
          </div>
          <div ref={stageRef} style={{ position: 'absolute', left: '50%', top: '50%', width: 0, height: 0 }}>
            <div style={{ position: 'absolute', left: -510, top: -300, width: 1020, height: 600, transformStyle: 'preserve-3d', transform: 'perspective(2600px) rotateX(55deg) rotateZ(-32deg)' }}>
              <div style={{ position: 'absolute', inset: -60, borderRadius: 24, backgroundImage: 'linear-gradient(var(--ln) 1px,transparent 1px),linear-gradient(90deg,var(--ln) 1px,transparent 1px)', backgroundSize: '40px 40px', opacity: 0.55 }} />
              {cols.map((c, i) => (
                <span key={i} style={{ position: 'absolute', left: c.x, top: -40, font: "600 13px 'JetBrains Mono',monospace", letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--mu)', whiteSpace: 'nowrap' }}>{c.l}</span>
              ))}
              {nodes.map((n, i) => (
                <div key={i} style={{ position: 'absolute', left: n.x, top: n.y, width: n.w, height: n.h, transformStyle: 'preserve-3d' }}>
                  <div style={{ position: 'absolute', right: '100%', top: 0, width: 22, height: '100%', transformOrigin: 'right center', transform: 'rotateY(90deg)', background: n.s1, transition: 'background .5s' }} />
                  <div style={{ position: 'absolute', left: 0, top: '100%', width: '100%', height: 22, transformOrigin: 'top center', transform: 'rotateX(90deg)', background: n.s2, transition: 'background .5s' }} />
                  <div style={{ position: 'absolute', inset: 0, transform: 'translateZ(22px)', background: n.bg, border: `1.5px solid ${n.b}`, padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 6, transition: 'background .5s,border-color .5s' }}>
                    <span style={{ font: "600 10px 'JetBrains Mono',monospace", letterSpacing: '0.06em', color: n.tc }}>{n.tag}</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <strong style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--tx)', lineHeight: 1.15 }}>{n.l}</strong>
                      <span style={{ fontSize: 12, lineHeight: 1.3, color: 'var(--mu)' }}>{n.s}</span>
                    </div>
                  </div>
                </div>
              ))}
              <svg viewBox="0 0 1020 600" width={1020} height={600} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', transform: 'translateZ(24px)', pointerEvents: 'none' }}>
                {links.map((l, i) => (
                  <path key={i} className="nhdb-dash" d={l.d} fill="none" stroke={l.c} strokeWidth={l.w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={l.da} opacity={l.o} />
                ))}
                {pk.map((p, i) => (
                  <g key={i}>
                    <circle r="11" fill="var(--ac)" opacity="0.22"><animateMotion dur={p.dur} begin={p.b} repeatCount="indefinite" path={p.d} /></circle>
                    <circle r="5" fill="var(--ac)"><animateMotion dur={p.dur} begin={p.b} repeatCount="indefinite" path={p.d} /></circle>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 1, background: 'var(--ln)', border: '1px solid var(--ln)', borderRadius: 24, overflow: 'hidden' }}>
          {steps.map((s, i) => (
            <div key={i} style={{ background: 'var(--s1)', padding: 24, display: 'flex', flexDirection: 'column', gap: 12, opacity: s.o, transition: 'opacity .5s' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10, font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>
                <span style={{ height: 2, width: s.w, background: 'var(--ac)', transition: 'width .6s' }} />{s.i}
              </span>
              <span style={{ fontSize: 16, lineHeight: 1.45, color: 'var(--tx)' }}>{s.t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
