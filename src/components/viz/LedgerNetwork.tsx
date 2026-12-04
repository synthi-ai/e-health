'use client'

import React from 'react'
import { useDesign } from '@/components/design/DesignProvider'

const OP: [number, number][] = [[300, 70], [519, 229], [435, 486], [165, 486], [81, 229]]

/** The isometric Fabric network: 5 org nodes feeding a central block stack. */
export function LedgerNetwork({ orgs }: { orgs: { k: string; n: string; r: string }[] }) {
  const { tick: k, fr } = useDesign()
  const netA = Math.floor(k / 1) % 5
  const lgNet = orgs.map((o, i) => {
    const a = i === netA
    return {
      k: o.k, x: OP[i][0], y: OP[i][1], path: `M${OP[i][0]} ${OP[i][1]} L300 300`,
      sw: a ? 2.5 : 1.5, op: a ? 1 : 0.45, b: (i * 0.48).toFixed(2) + 's',
      b2: a ? 'var(--ac)' : 'var(--ln)', top: a ? 'var(--ac)' : 'var(--s1)', tc: a ? 'var(--on)' : 'var(--tx)',
    }
  })
  const lgBlocks = [0, 1, 2, 3, 4].map(i => ({ z: i * 16, bg: i === 4 ? 'var(--tx)' : i === (k % 4) ? 'var(--ac2)' : 'var(--s1)' }))
  const lgBlockN = (fr ? 'bloc #' : 'block #') + (48210 + k)

  return (
    <div style={{ position: 'relative', height: 'clamp(420px,46vw,600px)', borderRadius: 32, overflow: 'hidden', border: '1px solid var(--ln)', background: 'radial-gradient(ellipse at 50% 55%,var(--ac2) 0%,var(--bg) 70%)' }}>
      <div style={{ position: 'absolute', left: '50%', top: '54%', width: 0, height: 0 }}>
        <div style={{ position: 'absolute', left: -300, top: -300, width: 600, height: 600, transformStyle: 'preserve-3d', transform: 'perspective(2200px) rotateX(58deg) rotateZ(-28deg)' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px dashed var(--ln)', backgroundImage: 'radial-gradient(circle,var(--ln) 1.2px,transparent 1.6px)', backgroundSize: '24px 24px' }} />
          <svg viewBox="0 0 600 600" width={600} height={600} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            {lgNet.map((o, i) => (
              <g key={i}>
                <path className="nhdb-dash" d={o.path} fill="none" stroke="var(--ac)" strokeWidth={o.sw} opacity={o.op} strokeDasharray="4 6" />
                <circle r="6" fill="var(--ac)"><animateMotion dur="2.4s" begin={o.b} repeatCount="indefinite" path={o.path} /></circle>
              </g>
            ))}
          </svg>
          {lgNet.map((o, i) => (
            <div key={i} style={{ position: 'absolute', left: o.x, top: o.y, width: 0, height: 0, transformStyle: 'preserve-3d' }}>
              <span style={{ position: 'absolute', left: -44, top: -44, width: 88, height: 88, borderRadius: 18, background: 'var(--s2)', border: `1.5px solid ${o.b2}`, transform: 'translateZ(0px)' }} />
              <span style={{ position: 'absolute', left: -44, top: -44, width: 88, height: 88, borderRadius: 18, background: 'var(--s1)', border: `1.5px solid ${o.b2}`, transform: 'translateZ(18px)' }} />
              <span style={{ position: 'absolute', left: -44, top: -44, width: 88, height: 88, borderRadius: 18, background: o.top, border: `1.5px solid ${o.b2}`, transform: 'translateZ(36px)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: "600 15px 'JetBrains Mono',monospace", color: o.tc, transition: 'background .5s,color .5s' }}>{o.k}</span>
            </div>
          ))}
          <div style={{ position: 'absolute', left: 300, top: 300, width: 0, height: 0, transformStyle: 'preserve-3d' }}>
            {lgBlocks.map((b, i) => (
              <span key={i} style={{ position: 'absolute', left: -56, top: -56, width: 112, height: 112, borderRadius: 22, background: b.bg, border: '1.5px solid var(--ac)', transform: `translateZ(${b.z}px)`, transition: 'background .5s' }} />
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 24, top: 20, display: 'flex', alignItems: 'center', gap: 10, font: "500 12px 'JetBrains Mono',monospace" }}>
        <span className="nhdb-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--ac)' }} />{lgBlockN}
      </div>
    </div>
  )
}
