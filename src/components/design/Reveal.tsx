'use client'

import React from 'react'
import { useInView } from 'react-intersection-observer'

type RevealProps<T extends keyof React.JSX.IntrinsicElements> = {
  as?: T
  delay?: number
  children: React.ReactNode
} & React.ComponentPropsWithoutRef<T>

/**
 * Reproduces the design's `data-reveal` behaviour: the element starts hidden
 * and fades/slides up (cubic-bezier(.16,1,.3,1)) the first time it scrolls into
 * view, with an optional per-item stagger delay.
 */
export function Reveal<T extends keyof React.JSX.IntrinsicElements = 'div'>({
  as,
  delay = 0,
  children,
  className = '',
  ...rest
}: RevealProps<T>) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1, rootMargin: '0px 0px -8% 0px' })
  const Tag = (as || 'div') as React.ElementType
  return (
    <Tag
      ref={ref}
      className={`nhdb-reveal${inView ? ' is-visible' : ''} ${className}`}
      style={{ animationDelay: delay ? `${delay}ms` : undefined, ...(rest as any).style }}
      {...(rest as any)}
    >
      {children}
    </Tag>
  )
}
