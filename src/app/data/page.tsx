'use client'

import React from 'react'
import { useDesign, UI } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'
import { ImageSlot } from '@/components/design/ImageSlot'

export default function DataPage() {
  const { t, fr } = useDesign()

  const logData = fr
    ? { t: 'Journal d’accès au dossier · vue patient', s: 'Exemple illustratif', rows: [['Aujourd’hui 10:42', 'Dr Nkoulou · Cardiologie', 'Consultation programmée', 'Autorisé'], ['Aujourd’hui 09:15', 'Laboratoire Pasteur', 'Dépôt de résultats', 'Autorisé'], ['Hier 22:07', 'Urgences CHU Yaoundé', 'Accès d’urgence', 'Urgence'], ['03/12 14:30', 'Pharmacie du Centre', 'Vérification d’ordonnance', 'Autorisé'], ['01/12 11:02', 'Assureur', 'Demande de dossier complet', 'Refusé']] }
    : { t: 'Record access log · patient view', s: 'Illustrative example', rows: [['Today 10:42', 'Dr Nkoulou · Cardiology', 'Scheduled visit', 'Granted'], ['Today 09:15', 'Pasteur Laboratory', 'Results upload', 'Granted'], ['Yesterday 22:07', 'Yaoundé Hospital ER', 'Emergency access', 'Emergency'], ['03/12 14:30', 'Central Pharmacy', 'Prescription check', 'Granted'], ['01/12 11:02', 'Insurer', 'Full record request', 'Denied']] }

  const rows = logData.rows.map(([at, who, why, st]) => ({
    at, who, why, st,
    bg: /Refus|Denied/.test(st) ? 'rgba(200,60,40,0.12)' : /Urgence|Emergency/.test(st) ? 'rgba(220,140,40,0.15)' : 'var(--ac2)',
    c: /Refus|Denied/.test(st) ? '#C23B2A' : /Urgence|Emergency/.test(st) ? 'var(--warn)' : 'var(--ac)',
  }))

  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.data.eyebrow}</Reveal>
          <Reveal as="h1" delay={80} style={{ margin: 0, maxWidth: 980, fontSize: 'clamp(44px,6.6vw,96px)', lineHeight: 0.98, letterSpacing: '-0.05em', fontWeight: 600, textWrap: 'balance' }}>{t.data.h}</Reveal>
        </div>
      </section>

      <section style={{ padding: '64px 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', gap: '40px 48px' }}>
          {t.data.principles.map((pr: any, i: number) => (
            <Reveal key={i} delay={i * 60} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 24, borderTop: '1px solid var(--tx)' }}>
              <strong style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{pr.t}</strong>
              <span style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--mu)' }}>{pr.d}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding: 'clamp(72px,9vw,128px) 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', borderRadius: 28, overflow: 'hidden', background: 'var(--s2)', height: 'clamp(320px,42vw,560px)' }}>
          <ImageSlot src={UI('1759593047536-5258c3c6a527')} credit="Amari Shutters / Unsplash" />
        </Reveal>
      </section>

      <section style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <Reveal style={{ maxWidth: 1200, margin: '0 auto', borderRadius: 32, background: 'var(--s1)', border: '1px solid var(--ln)', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid var(--ln)' }}>
            <strong style={{ fontSize: 16, fontWeight: 600 }}>{logData.t}</strong>
            <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{logData.s}</span>
          </div>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,160px),1fr))', gap: '8px 16px', padding: '16px 24px', borderBottom: '1px solid var(--ln)', fontSize: 14, alignItems: 'center' }}>
              <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{r.at}</span>
              <strong style={{ fontWeight: 600 }}>{r.who}</strong>
              <span style={{ color: 'var(--mu)' }}>{r.why}</span>
              <span style={{ justifySelf: 'start', font: "500 11px 'JetBrains Mono',monospace", padding: '4px 8px', borderRadius: 6, background: r.bg, color: r.c }}>{r.st}</span>
            </div>
          ))}
        </Reveal>
        <div style={{ maxWidth: 1200, margin: '56px auto 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ font: "500 12px 'JetBrains Mono',monospace", color: 'var(--mu)' }}>{t.data.stdT}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {t.data.std.map((s: string, i: number) => (
              <span key={i} style={{ fontSize: 16, fontWeight: 600, padding: '12px 18px', borderRadius: 14, border: '1px solid var(--ln)' }}>{s}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
