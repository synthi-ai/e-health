'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface BlockchainNetworkProps {
  nodeCount?: number
  className?: string
}

export const BlockchainNetwork: React.FC<BlockchainNetworkProps> = ({
  nodeCount = 6,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const nodes = containerRef.current.querySelectorAll('.network-node')
    
    // Animation des nœuds
    nodes.forEach((node, index) => {
      gsap.to(node, {
        scale: 1.2,
        duration: 2 + Math.random(),
        delay: index * 0.3,
        yoyo: true,
        repeat: -1,
        ease: 'power2.inOut',
      })
    })

    // Animation des connexions
    const connections = containerRef.current.querySelectorAll('.connection-line')
    connections.forEach((line, index) => {
      gsap.fromTo(line, 
        { strokeDasharray: 0 },
        {
          strokeDasharray: 200,
          duration: 3,
          delay: index * 0.5,
          repeat: -1,
          ease: 'none',
        }
      )
    })
  }, [])

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Réseau de nœuds blockchain animé */}
      <svg viewBox="0 0 400 400" className="w-full h-full">
        {/* Nœuds */}
        {Array.from({ length: nodeCount }).map((_, index) => {
          const angle = (index * 360 / nodeCount) * (Math.PI / 180)
          const radius = 120
          const centerX = 200
          const centerY = 200
          const x = centerX + Math.cos(angle) * radius
          const y = centerY + Math.sin(angle) * radius

          return (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r="12"
                className="network-node fill-blue-500 drop-shadow-lg"
              />
              <line
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                className="connection-line stroke-cyan-400 stroke-2 opacity-60"
                strokeDasharray="0"
              />
            </g>
          )
        })}
        
        {/* Nœud central */}
        <circle
          cx="200"
          cy="200"
          r="16"
          className="network-node fill-purple-600 drop-shadow-xl"
        />
      </svg>
    </div>
  )
}