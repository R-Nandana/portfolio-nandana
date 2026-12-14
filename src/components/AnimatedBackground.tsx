import { useEffect, useState } from 'react'

export function AnimatedBackground() {
  const [spot, setSpot] = useState({ x: 55, y: 25 })
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (event: MouseEvent) => setSpot({ x: event.clientX / window.innerWidth * 100, y: event.clientY / window.innerHeight * 100 })
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return <div className="ambient" aria-hidden="true" style={{ '--mx': `${spot.x}%`, '--my': `${spot.y}%` } as React.CSSProperties}><i /><i /><i /><div className="stars">{Array.from({ length: 30 }, (_, i) => <b key={i} style={{ '--i': i } as React.CSSProperties} />)}</div></div>
}
