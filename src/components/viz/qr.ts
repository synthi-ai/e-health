// Deterministic faux-QR generators, ported 1:1 from the reference runtime.

// 21×21 grid of cells → array of 441 colours ('var(--tx)' | 'transparent').
// Used by the VeriCare prescription card.
export function qrCells(): string[] {
  return Array.from({ length: 441 }, (_, i) => {
    const x = i % 21
    const y = Math.floor(i / 21)
    const f = (cx: number, cy: number): boolean | null => {
      const dx = x - cx, dy = y - cy
      if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null
      const m = Math.max(Math.abs(dx - 3), Math.abs(dy - 3))
      return m === 3 || m <= 1
    }
    const fp = f(0, 0) ?? f(14, 0) ?? f(0, 14)
    const on = fp !== null ? fp : ((x * 31 + y * 17 + x * y) % 7) < 3
    return on ? 'var(--tx)' : 'transparent'
  })
}

// Returns an SVG path string for a 21×21 faux-QR (used by VITALIS phone screens).
export function qrPath(): string {
  const n = 21
  const on = (x: number, y: number): boolean => {
    const f = (a: number, b: number) => x >= a && x < a + 7 && y >= b && y < b + 7
    for (const [a, b] of [[0, 0], [14, 0], [0, 14]] as [number, number][]) {
      if (f(a, b)) {
        const dx = x - a, dy = y - b
        return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)
      }
    }
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return false
    return ((x * 7 + y * 13 + x * y * 3) % 5) < 2
  }
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (on(x, y)) d += `M${x} ${y}h1v1h-1z`
  return d
}
