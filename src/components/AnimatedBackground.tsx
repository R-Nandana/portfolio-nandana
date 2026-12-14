import { useEffect, useState, type CSSProperties } from 'react'

const particles = Array.from({ length: 30 }, (_, index) => ({
  x: (index * 47 + 13) % 97,
  y: (index * 29 + Math.floor(index / 3) * 17 + 7) % 91,
  duration: 3 + index % 5,
}))

export function AnimatedBackground() {
  const [spot, setSpot] = useState({ x: 55, y: 25 })

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarsePointer || reducedMotion) return

    const move = (event: MouseEvent) => {
      setSpot({
        x: event.clientX / window.innerWidth * 100,
        y: event.clientY / window.innerHeight * 100,
      })
    }

    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  const backgroundStyle = {
    '--mx': spot.x + '%',
    '--my': spot.y + '%',
  } as CSSProperties

  return (
    <div className="ambient" aria-hidden="true" style={backgroundStyle}>
      <i />
      <i />
      <i />
      <div className="stars">
        {particles.map((particle, index) => (
          <b
            key={index}
            style={{
              '--i': index,
              '--x': particle.x + '%',
              '--y': particle.y + '%',
              '--duration': particle.duration + 's',
            } as CSSProperties}
          />
        ))}
      </div>
    </div>
  )
}
