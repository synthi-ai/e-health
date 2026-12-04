'use client'

import React, { useState } from 'react'

/**
 * Replacement for the reference `image-slot` web component: shows the photo,
 * a subtle placeholder background while loading, and the Unsplash credit in a
 * small pill at the bottom-right — exactly like the export.
 */
export function ImageSlot({
  src,
  credit,
  alt = '',
  className = '',
  style,
  rounded = false,
}: {
  src: string
  credit?: string
  alt?: string
  className?: string
  style?: React.CSSProperties
  rounded?: boolean
}) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'var(--s2)',
        borderRadius: rounded ? 'inherit' : undefined,
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: loaded ? 1 : 0,
          transition: 'opacity .6s ease',
        }}
      />
      {credit && (
        <span
          style={{
            position: 'absolute',
            right: 8,
            bottom: 8,
            padding: '3px 8px',
            borderRadius: 999,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            color: '#fff',
            background: 'rgba(0,0,0,0.42)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            pointerEvents: 'none',
          }}
        >
          {credit}
        </span>
      )}
    </div>
  )
}
