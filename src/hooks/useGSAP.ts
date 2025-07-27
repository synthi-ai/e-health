import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export const useGSAP = () => {
  const scopeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animations will be scoped to this context
    }, scopeRef)

    return () => ctx.revert()
  }, [])

  return scopeRef
}

export const animateOnScroll = (
  element: string | Element,
  animation: gsap.TweenVars,
  triggerOptions?: ScrollTrigger.Vars
) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 50 },
    {
      ...animation,
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        ...triggerOptions,
      },
    }
  )
}