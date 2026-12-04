'use client'

import React from 'react'

const DOTS: [number, number][] = [
  [-80, -60], [40, -90], [70, 30], [-30, 60], [-100, 40], [90, -20], [0, 0], [-50, -100],
]

/**
 * The floating isometric stack of the four NHDB layers (used on Home and
 * Platform). Cards are stacked along Z; the selected one lights up in accent.
 */
export function Layers3D({
  layers,
  selected,
  onSelect,
  scale = 1,
}: {
  layers: { k: string; n: string }[]
  selected: number
  onSelect: (i: number) => void
  scale?: number
}) {
  return (
    <div className="nhdb-float" style={{ position: 'relative', width: 0, height: 0, perspective: 1800, marginTop: 140 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: `rotateX(60deg) rotateZ(-40deg)${scale !== 1 ? ` scale(${scale})` : ''}` }}>
        {layers.map((x, i) => {
          const sel = i === selected
          return (
            <div
              key={i}
              onClick={() => onSelect(i)}
              style={{
                position: 'absolute', left: -130, top: -130, width: 260, height: 260,
                borderRadius: 22, cursor: 'pointer', transform: `translateZ(${i * 80}px)`,
                backgroundColor: sel ? 'var(--ac2)' : 'var(--s1)',
                backgroundImage: 'linear-gradient(var(--ln) 1px,transparent 1px),linear-gradient(90deg,var(--ln) 1px,transparent 1px)',
                backgroundSize: '26px 26px',
                border: `1.5px solid ${sel ? 'var(--ac)' : 'var(--ln)'}`,
                boxShadow: '0 30px 60px -20px rgba(6,30,26,0.35)',
                transition: 'background-color .4s,border-color .4s',
                display: 'flex', alignItems: 'flex-end', padding: 18,
              }}
            >
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ font: "500 11px 'JetBrains Mono',monospace", color: 'var(--ac)' }}>{x.k}</span>
                <strong style={{ fontSize: 18, fontWeight: 600, color: 'var(--tx)' }}>{x.n}</strong>
              </span>
            </div>
          )
        })}
        {DOTS.map(([x, y], i) => (
          <span
            key={`d${i}`}
            className="nhdb-up"
            style={{ position: 'absolute', left: x, top: y, width: 8, height: 8, borderRadius: '50%', background: 'var(--ac)', boxShadow: '0 0 12px var(--ac)', animationDelay: `${i * 500}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
