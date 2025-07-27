'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 1,
}) => {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const getInitialTransform = () => {
      switch (direction) {
        case 'up':
          return { y: 50, x: 0 }
        case 'down':
          return { y: -50, x: 0 }
        case 'left':
          return { x: 50, y: 0 }
        case 'right':
          return { x: -50, y: 0 }
        default:
          return { y: 50, x: 0 }
      }
    }

    const initialTransform = getInitialTransform()

    gsap.fromTo(
      element,
      {
        opacity: 0,
        ...initialTransform,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [direction, delay, duration])

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  )
}