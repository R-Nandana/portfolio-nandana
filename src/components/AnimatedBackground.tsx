import { useEffect, useState, type CSSProperties } from 'react'

const particles = Array.from({ length: 30 }, (_, index) => ({
  x: (index * 47 + 13) % 97,
  y: (index * 29 + Math.floor(index / 3) * 17 + 7) % 91,
  duration: 3 + index % 5,
}))

const networkNodes = [
  [80, 170], [230, 105], [345, 225], [470, 125], [610, 205], [760, 115], [900, 225], [1060, 120], [1230, 205], [1370, 110],
  [150, 440], [320, 355], [500, 475], [680, 360], [860, 480], [1030, 365], [1200, 470], [1370, 370],
  [70, 700], [250, 610], [430, 755], [620, 625], [800, 760], [990, 625], [1170, 750], [1370, 635],
]
const networkLinks = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [0, 10], [1, 11], [2, 11], [2, 12], [3, 12], [4, 12], [4, 13], [5, 13], [6, 13], [6, 14], [7, 14], [7, 15], [8, 15], [8, 16], [9, 17], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [10, 18], [11, 19], [12, 19], [12, 20], [13, 20], [13, 21], [14, 21], [14, 22], [15, 22], [15, 23], [16, 23], [16, 24], [17, 25], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25]]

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
      <svg className="aurora-ribbons" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ribbon-cyan-gradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="var(--ribbon-cyan)" stopOpacity=".78" /><stop offset="50%" stopColor="var(--ribbon-cyan)" /><stop offset="100%" stopColor="var(--ribbon-cyan)" stopOpacity=".3" /></linearGradient>
          <linearGradient id="ribbon-violet-gradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="var(--ribbon-violet)" stopOpacity=".7" /><stop offset="55%" stopColor="var(--ribbon-violet)" /><stop offset="100%" stopColor="var(--ribbon-violet)" stopOpacity=".48" /></linearGradient>
          <linearGradient id="ribbon-nebula-gradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="var(--ribbon-cyan)" stopOpacity="0" /><stop offset="40%" stopColor="var(--ribbon-cyan)" stopOpacity=".45" /><stop offset="100%" stopColor="var(--ribbon-violet)" stopOpacity=".1" /></linearGradient>
        </defs>
        <g className="nebula-ribbon"><path d="M -80 760 C 210 675, 430 835, 710 755 S 1190 685, 1520 790" stroke="url(#ribbon-nebula-gradient)" /></g>
        <g className="cyan-ribbon"><path className="ribbon-halo" d="M -80 475 C 330 445, 850 490, 1520 650" /><path className="ribbon-core" d="M -80 475 C 330 445, 850 490, 1520 650" /></g>
        <g className="violet-ribbon"><path className="ribbon-halo" d="M -80 585 C 380 535, 920 390, 1520 375" /><path className="ribbon-core" d="M -80 585 C 380 535, 920 390, 1520 375" /></g>
      </svg>
      <svg className="neural-network" viewBox="0 0 1440 900" preserveAspectRatio="none">
        {networkLinks.map(([from, to], index) => {
          const start = networkNodes[from]
          const end = networkNodes[to]
          return <line key={index} className="network-link" x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} style={{ '--link-delay': (index % 9) * -0.7 + 's' } as CSSProperties} />
        })}
        {networkNodes.map(([x, y], index) => <circle key={index} className="network-node" cx={x} cy={y} r={index % 5 === 0 ? 2.6 : 1.8} style={{ '--node-delay': (index % 8) * -0.6 + 's' } as CSSProperties} />)}
      </svg>
      <div className="cosmic-trails"><i /><i /><i /></div>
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
