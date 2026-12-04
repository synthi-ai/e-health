'use client'

import React from 'react'
import Link from 'next/link'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'

const NC: Record<string, string> = { pb: '#FF8A7A', rx: '#7AB8FF', sy: '#FFC857', ex: '#3DDBB0', tm: '#C9A7FF', neg: '#9AA5A2' }
const NT = ['pb', 'rx', 'sy', 'ex', 'tm', 'neg']
const XI: [string, string][] = [
  ['1691139600454-8509688d68f9', 'CDC'], ['1764885518098-781b23d50e7f', 'LEDC'],
  ['1576671081741-c538eafccfff', 'National Cancer Institute'], ['1582719471137-c3967ffb1c42', 'National Cancer Institute'],
  ['1739285388427-d6f85d12a8fc', 'Ninthgrid'], ['1579165466949-3180a3d056d5', 'CDC'],
]

export default function IntelPage() {
  const { p, tick: k, fr, go } = useDesign()
  const pi = p.intel

  const nStep = k % 9
  const shown = NT.slice(0, Math.min(6, nStep + 1))
  const nlpDoc = pi.doc.map(([t, ty]: [string, string]) => {
    const on = !!ty && shown.includes(ty)
    return { t, bg: on ? NC[ty] + '33' : 'transparent', sh: on ? 'inset 0 -2px 0 ' + NC[ty] : 'none' }
  })
  const nlpLeg = NT.map(ty => ({ l: (pi.legend || {})[ty], c: NC[ty], o: shown.includes(ty) ? 1 : 0.35 }))
  const nlpCodes = pi.codes.map((c: any, i: number) => { const on = nStep >= 6 + Math.floor(i / 2) || nStep >= 8; return { n: c[0], a: c[1], b: c[2], o: on ? 1 : 0.15, y: on ? '0' : '6px' } })
  const pipe = pi.pipe.map((pp: any, i: number) => {
    const a = i === k % pi.pipe.length; const d = i < k % pi.pipe.length
    return { ...pp, i: '0' + (i + 1), bg: a ? 'var(--ac2)' : 'var(--s1)', b: a ? 'var(--ac)' : 'var(--ln)', tc: (a || d) ? 'var(--ac)' : 'var(--mu)', y: a ? '-8px' : '0' }
  })
  const iCases = pi.cases.map((c: any, i: number) => ({ ...c, img: XI[c.img % XI.length][0], cr: XI[c.img % XI.length][1], id: 'syn-intel-case-' + i }))

  const ai = fr ? {
    eyebrow: 'Intelligence artificielle', h: 'Le soignant parle au patient. NHDB rédige le dossier.', l: 'Nos modèles écoutent la consultation, structurent la note clinique et retrouvent les protocoles nationaux. Ils tournent sur les serveurs du pays et le soignant valide chaque ligne avant qu’elle n’entre dans le dossier.',
    rec: 'Consultation en cours', ctx: 'CSI de Mvog-Ada · Dr Nkoulou · Patient #A-2291', colA: 'Conversation', colB: 'Note clinique générée', ok: 'Valider et signer', edit: 'Modifier',
    lines: [['MÉDECIN', 'Depuis quand avez-vous de la fièvre ?'], ['PATIENTE', 'Trois jours. Avec des frissons la nuit et mal à la tête.'], ['MÉDECIN', 'Le test rapide est positif. Vous prenez autre chose en ce moment ?'], ['PATIENTE', 'Seulement du paracétamol, et un traitement pour la tension.'], ['MÉDECIN', 'On commence l’artéméther-luméfantrine, et on se revoit dans trois jours.']],
    note: [['MOTIF', 'Fièvre depuis 3 jours, frissons nocturnes, céphalées', '00:12'], ['EXAMEN', 'TDR paludisme positif', '00:41'], ['TRAITEMENTS', 'Paracétamol, antihypertenseur. Aucune interaction majeure détectée', '00:58'], ['PRESCRIPTION', 'Artéméther-luméfantrine, 3 jours. Ordonnance prête pour VeriCare', '01:20'], ['SUIVI', 'Contrôle à J3, rappel envoyé dans VITALIS', '01:24']],
    qaT: 'Recherche clinique', q: 'Quelle prise en charge pour un paludisme simple chez l’adulte hypertendu ?', a: 'Le protocole national recommande une combinaison à base d’artémisinine en première intention [1]. Aucune adaptation n’est nécessaire pour un antihypertenseur courant, mais la tension doit être surveillée en cas de fièvre élevée [2]. Revoir le patient à J3 si les symptômes persistent [1].',
    cites: [{ n: '[1]', t: 'Protocole national paludisme, 2024' }, { n: '[2]', t: 'OMS, Guidelines for malaria' }],
    caps: [{ k: 'SCRIBE', t: 'Notes cliniques automatiques', d: 'La conversation devient une note structurée en HL7 FHIR, liée à chaque passage.' }, { k: 'RECHERCHE', t: 'Réponses sourcées', d: 'Questions cliniques répondues à partir des protocoles nationaux, avec leurs références.' }, { k: 'SÉCURITÉ', t: 'Interactions et allergies', d: 'Vérifiées sur tout l’historique SANUS au moment de prescrire.' }, { k: 'DOCUMENTS', t: 'Lecture des documents', d: 'Résultats et ordonnances papier convertis en données structurées.' }, { k: 'ÉPIDÉMIO', t: 'Détection précoce', d: 'Signaux faibles repérés par district avant qu’une épidémie ne s’étende.' }, { k: 'FRAUDE', t: 'Contrôle des remboursements', d: 'Actes incohérents signalés à l’assureur, preuve VeriCare à l’appui.' }],
    guard: ['Modèles hébergés dans le pays', 'Validation humaine obligatoire', 'Chaque phrase reliée à sa source', 'Évaluation des biais avant déploiement'],
  } : {
    eyebrow: 'Artificial intelligence', h: 'The clinician talks to the patient. NHDB writes the record.', l: 'Our models listen to the visit, structure the clinical note and look up national protocols. They run on in-country servers, and the clinician approves every line before it enters the record.',
    rec: 'Visit in progress', ctx: 'Mvog-Ada health centre · Dr Nkoulou · Patient #A-2291', colA: 'Conversation', colB: 'Generated clinical note', ok: 'Approve and sign', edit: 'Edit',
    lines: [['DOCTOR', 'How long have you had a fever?'], ['PATIENT', 'Three days. Chills at night and a headache.'], ['DOCTOR', 'The rapid test is positive. Are you taking anything else?'], ['PATIENT', 'Just paracetamol, and a blood pressure treatment.'], ['DOCTOR', 'We start artemether-lumefantrine and I see you again in three days.']],
    note: [['REASON', 'Fever for 3 days, night chills, headache', '00:12'], ['EXAM', 'Malaria RDT positive', '00:41'], ['MEDICATIONS', 'Paracetamol, antihypertensive. No major interaction found', '00:58'], ['PRESCRIPTION', 'Artemether-lumefantrine, 3 days. Ready for VeriCare', '01:20'], ['FOLLOW-UP', 'Check at day 3, reminder sent in VITALIS', '01:24']],
    qaT: 'Clinical search', q: 'How should uncomplicated malaria be treated in an adult with hypertension?', a: 'The national protocol recommends an artemisinin-based combination as first line [1]. No adjustment is needed for a common antihypertensive, but blood pressure should be monitored with high fever [2]. Review the patient at day 3 if symptoms persist [1].',
    cites: [{ n: '[1]', t: 'National malaria protocol, 2024' }, { n: '[2]', t: 'WHO Guidelines for malaria' }],
    caps: [{ k: 'SCRIBE', t: 'Automatic clinical notes', d: 'The conversation becomes a structured HL7 FHIR note, linked to each passage.' }, { k: 'SEARCH', t: 'Sourced answers', d: 'Clinical questions answered from national protocols, with references.' }, { k: 'SAFETY', t: 'Interactions and allergies', d: 'Checked against the full SANUS history at the moment of prescribing.' }, { k: 'DOCUMENTS', t: 'Document reading', d: 'Paper results and prescriptions turned into structured data.' }, { k: 'EPIDEMIOLOGY', t: 'Early detection', d: 'Weak signals spotted by district before an outbreak spreads.' }, { k: 'FRAUD', t: 'Claims control', d: 'Inconsistent claims flagged to the insurer with VeriCare proof.' }],
    guard: ['Models hosted in-country', 'Mandatory human review', 'Every sentence linked to its source', 'Bias evaluation before deployment'],
  }

  const aiStep = k % 12, nL = ai.lines.length
  const aiLines = ai.lines.map((x, i) => { const on = i <= aiStep; return { who: x[0], t: x[1], sc: i % 2 ? '#3DDBB0' : 'rgba(234,242,239,0.55)', o: on ? (i === Math.min(aiStep, nL - 1) ? 1 : 0.55) : 0, y: on ? '0' : '8px', hl: i === aiStep ? 'rgba(61,219,176,0.18)' : 'transparent' } })
  const aiNote = ai.note.map((f, i) => { const on = i < aiStep; return { k: f[0], v: f[1], src: '↳ ' + f[2], o: on ? 1 : 0.15, b: i === aiStep - 1 ? '#3DDBB0' : 'rgba(255,255,255,0.08)', bg: i === aiStep - 1 ? 'rgba(61,219,176,0.08)' : 'transparent' } })
  const aiClock = '0' + Math.floor((60 + aiStep * 7) / 60) + ':' + String((60 + aiStep * 7) % 60).padStart(2, '0')
  const qn = Math.min(ai.a.length, Math.round(((k % 14) / 8) * ai.a.length))
  const aiAns = ai.a.slice(0, qn), aiCaret = qn < ai.a.length && k % 2 ? 1 : 0

  const dark = { background: '#0A1513', color: '#EAF2EF' } as React.CSSProperties

  return (
    <main>
      {/* Hero + NLP demo */}
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pi.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 1100, fontSize: 'clamp(46px,7.4vw,112px)', lineHeight: 0.95, letterSpacing: '-0.055em', fontWeight: 600, textWrap: 'balance' }}>{pi.h}</Reveal>
          <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 720, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{pi.l}</Reveal>
          <Reveal delay={240} style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#icases" onClick={go('intel', { anchor: 'icases' })} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, background: 'var(--ac)', color: 'var(--on)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{pi.a}</a>
            <Link href="/contact" onClick={go('contact')} style={{ minHeight: 52, padding: '0 24px', borderRadius: 999, border: '1px solid var(--ln)', color: 'var(--tx)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center' }}>{pi.b}</Link>
          </Reveal>
          <Reveal style={{ marginTop: 24, borderRadius: 32, ...dark, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,460px),1fr))' }}>
            <div style={{ padding: 'clamp(24px,3.5vw,48px)', display: 'flex', flexDirection: 'column', gap: 20, borderRight: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>{pi.nlpT}</span>
              <p style={{ margin: 0, fontSize: 'clamp(19px,1.9vw,24px)', lineHeight: 1.7, letterSpacing: '-0.01em' }}>
                {nlpDoc.map((s: any, i: number) => (
                  <span key={i} style={{ padding: '2px 0', borderRadius: 5, background: s.bg, boxShadow: s.sh, transition: 'background .6s,box-shadow .6s' }}>{s.t}</span>
                ))}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {nlpLeg.map((g: any, i: number) => (
                  <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, padding: '6px 10px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.14)', opacity: g.o, transition: 'opacity .6s' }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: g.c }} />{g.l}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ padding: 'clamp(24px,3.5vw,48px)', display: 'flex', flexDirection: 'column', gap: 6, background: 'rgba(255,255,255,0.03)' }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.55)', marginBottom: 10 }}>HL7 FHIR · CIM-10 · SNOMED CT · LOINC · ATC</span>
              {nlpCodes.map((c: any, i: number) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,130px),1fr))', gap: '6px 12px', padding: '14px 0', borderTop: '1px solid rgba(255,255,255,0.08)', opacity: c.o, transform: `translateY(${c.y})`, transition: 'opacity .6s,transform .6s' }}>
                  <strong style={{ fontSize: 15, fontWeight: 600 }}>{c.n}</strong>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>{c.a}</span>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.6)' }}>{c.b}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* AI scribe */}
      <section id="ai-i" style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{ai.eyebrow}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 980, fontSize: 'clamp(40px,5.6vw,80px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{ai.h}</Reveal>
          <Reveal as="p" style={{ margin: 0, maxWidth: 680, fontSize: 19, lineHeight: 1.5, color: 'var(--mu)', textWrap: 'pretty' }}>{ai.l}</Reveal>

          <Reveal style={{ marginTop: 20, borderRadius: 32, ...dark, overflow: 'hidden', boxShadow: '0 60px 120px -60px rgba(6,30,26,0.6)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10, font: "500 12px 'JetBrains Mono',monospace" }}><span className="nhdb-pulse" style={{ width: 9, height: 9, borderRadius: '50%', background: '#FF5A4E' }} />{ai.rec} · {aiClock}</span>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.6)' }}>{ai.ctx}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))' }}>
              <div style={{ padding: 'clamp(20px,3vw,36px)', display: 'flex', flexDirection: 'column', gap: 16, borderRight: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.55)' }}>{ai.colA}</span>
                {aiLines.map((x: any, i: number) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: 12, opacity: x.o, transform: `translateY(${x.y})`, transition: 'opacity .6s,transform .6s' }}>
                    <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: x.sc, paddingTop: 3 }}>{x.who}</span>
                    <span style={{ fontSize: 17, lineHeight: 1.5 }}><span style={{ background: x.hl, borderRadius: 4, transition: 'background .6s' }}>{x.t}</span></span>
                  </div>
                ))}
              </div>
              <div style={{ padding: 'clamp(20px,3vw,36px)', display: 'flex', flexDirection: 'column', gap: 12, background: 'rgba(255,255,255,0.03)' }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.55)' }}>{ai.colB}</span>
                {aiNote.map((f: any, i: number) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '14px 16px', borderRadius: 14, border: `1px solid ${f.b}`, background: f.bg, transition: 'all .6s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                      <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: '#3DDBB0' }}>{f.k}</span>
                      <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'rgba(234,242,239,0.5)', opacity: f.o, transition: 'opacity .6s' }}>{f.src}</span>
                    </div>
                    <span style={{ fontSize: 15, lineHeight: 1.45, opacity: f.o, transition: 'opacity .6s' }}>{f.v}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                  <span style={{ minHeight: 44, padding: '0 18px', borderRadius: 999, background: '#3DDBB0', color: '#06201C', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center' }}>{ai.ok}</span>
                  <span style={{ minHeight: 44, padding: '0 18px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center' }}>{ai.edit}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 20 }}>
            <div style={{ borderRadius: 28, background: 'var(--s1)', border: '1px solid var(--ln)', padding: 'clamp(24px,3vw,36px)', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{ai.qaT}</span>
              <div style={{ alignSelf: 'flex-end', maxWidth: '90%', padding: '14px 18px', borderRadius: '18px 18px 4px 18px', background: 'var(--tx)', color: 'var(--bg)', fontSize: 16, lineHeight: 1.45 }}>{ai.q}</div>
              <div style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--tx)' }}>{aiAns}<span style={{ display: 'inline-block', width: 2, height: '1em', verticalAlign: -2, marginLeft: 2, background: 'var(--ac)', opacity: aiCaret }} /></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {ai.cites.map((c: any, i: number) => (
                  <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, padding: '8px 12px', borderRadius: 10, border: '1px solid var(--ln)' }}>
                    <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{c.n}</span>{c.t}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {ai.caps.map((c: any, i: number) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 16, padding: '18px 0', borderTop: '1px solid var(--ln)' }}>
                  <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--ac)', paddingTop: 4 }}>{c.k}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <strong style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em' }}>{c.t}</strong>
                    <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>{c.d}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {ai.guard.map((g: string, i: number) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, padding: '10px 16px', borderRadius: 999, border: '1px solid var(--ln)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ac)' }} />{g}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Modules */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pi.modT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pi.modH}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 1, background: 'var(--ln)', border: '1px solid var(--ln)', borderRadius: 28, overflow: 'hidden', marginTop: 12 }}>
            {pi.mods.map((m: any, i: number) => (
              <Reveal key={i} delay={i * 40} style={{ background: 'var(--bg)', padding: 28, minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
                <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{m.k}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <strong style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>{m.t}</strong>
                  <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--mu)' }}>{m.d}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pi.pipeT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pi.pipeH}</Reveal>
          <Reveal style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 12 }}>
            {pipe.map((pp: any, i: number) => (
              <div key={i} style={{ borderRadius: 22, padding: 22, minHeight: 200, display: 'flex', flexDirection: 'column', gap: 12, background: pp.bg, border: `1px solid ${pp.b}`, transform: `translateY(${pp.y})`, transition: 'all .6s cubic-bezier(.16,1,.3,1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: pp.tc }}>{pp.i}</span>
                  <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{pp.k}</span>
                </div>
                <strong style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>{pp.t}</strong>
                <span style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--mu)' }}>{pp.d}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Cases */}
      <section id="icases" style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pi.casesT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pi.casesH}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap: 20, marginTop: 12 }}>
            {iCases.map((c: any, i: number) => (
              <Reveal as="article" key={i} delay={i * 50} style={{ borderRadius: 28, overflow: 'hidden', background: 'var(--s1)', border: '1px solid var(--ln)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 240, background: 'var(--s2)' }}><ImageSlot src={UI(c.img)} credit={`${c.cr} / Unsplash`} alt={c.who} /></div>
                <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{c.who}</span>
                  <strong style={{ fontSize: 23, fontWeight: 600, letterSpacing: '-0.02em' }}>{c.t}</strong>
                  <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--mu)', flex: 1 }}>{c.d}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, paddingTop: 14, borderTop: '1px solid var(--ln)' }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ac)' }} />{c.r}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Governance */}
      <section style={{ padding: 'clamp(96px,12vw,180px) 24px 0' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{pi.govT}</Reveal>
          <Reveal as="h2" style={{ margin: 0, maxWidth: 940, fontSize: 'clamp(36px,5vw,68px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600, textWrap: 'balance' }}>{pi.govH}</Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: '40px 48px', marginTop: 12 }}>
            {pi.gov.map((g: any, i: number) => (
              <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 24, borderTop: '1px solid var(--tx)' }}>
                <strong style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>{g.t}</strong>
                <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--mu)' }}>{g.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
