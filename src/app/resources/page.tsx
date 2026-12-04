'use client'

import React from 'react'
import { useDesign } from '@/components/design/DesignProvider'
import { Reveal } from '@/components/design/Reveal'

const CODE: [string, string][] = [
  ['$ curl https://api.nhdb.health/fhir/r4/Patient/NHID-237-0041 \\', '#DDE7E5'],
  ['    -H "Authorization: Bearer $TOKEN"', '#7F8F92'], ['', ''],
  ['{', '#DDE7E5'],
  ['  "resourceType": "Patient",', '#3DD6B3'],
  ['  "id": "NHID-237-0041",', '#DDE7E5'],
  ['  "name": [{ "family": "Ngo", "given": ["Aïcha"] }],', '#DDE7E5'],
  ['  "birthDate": "1987-04-12",', '#DDE7E5'],
  ['  "meta": {', '#DDE7E5'],
  ['    "security": [{ "code": "consent-verified" }],', '#3DD6B3'],
  ['    "tag": [{ "code": "vericare:4812309" }]', '#3DD6B3'],
  ['  }', '#DDE7E5'], ['}', '#DDE7E5'],
]

export default function ResourcesPage() {
  const { t } = useDesign()
  return (
    <main>
      <section style={{ padding: 'clamp(64px,9vw,128px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: 48, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Reveal as="span" style={{ font: "500 13px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{t.resources.eyebrow}</Reveal>
            <Reveal as="h1" delay={80} style={{ margin: 0, fontSize: 'clamp(48px,7vw,104px)', lineHeight: 0.95, letterSpacing: '-0.05em', fontWeight: 600 }}>{t.resources.h}</Reveal>
            <Reveal as="p" delay={160} style={{ margin: 0, maxWidth: 520, fontSize: 20, lineHeight: 1.5, color: 'var(--mu)' }}>{t.resources.l}</Reveal>
          </div>
          <Reveal style={{ borderRadius: 24, background: '#0A1214', color: '#DDE7E5', overflow: 'hidden', boxShadow: '0 40px 100px -40px rgba(6,30,26,0.6)' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#3A4446' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#3A4446' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#3A4446' }} />
              <span style={{ marginLeft: 10, font: "500 12px 'JetBrains Mono',monospace", color: '#7F8F92' }}>GET /fhir/r4/Patient</span>
            </div>
            <div style={{ padding: '20px 22px', font: "400 13px/1.7 'JetBrains Mono',monospace", overflowX: 'auto' }}>
              {CODE.map(([s, c], i) => (
                <div key={i} style={{ whiteSpace: 'pre', color: c }}>{s || ' '}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="docs" style={{ padding: 'clamp(96px,12vw,160px) 24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 16 }}>
          {t.resources.docs.map((d: any, i: number) => (
            <Reveal as="a" key={i} delay={i * 50} {...{ href: '/resources' }} style={{ padding: 28, borderRadius: 20, background: 'var(--s1)', border: '1px solid var(--ln)', display: 'flex', justifyContent: 'space-between', gap: 16, color: 'var(--tx)' }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <strong style={{ fontSize: 20, fontWeight: 600 }}>{d.t}</strong>
                <span style={{ fontSize: 15, color: 'var(--mu)' }}>{d.d}</span>
              </span>
              <span style={{ color: 'var(--ac)', fontSize: 20 }}>→</span>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
