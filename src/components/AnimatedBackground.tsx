import { useEffect, useRef, useState, type CSSProperties } from 'react'

const particles = Array.from({ length: 30 }, (_, index) => ({
  x: (index * 47 + 13) % 97,
  y: (index * 29 + Math.floor(index / 3) * 17 + 7) % 91,
  duration: 3 + index % 5,
}))

type NetworkPoint = { x: number; y: number; vx: number; vy: number; radius: number }

export function AnimatedBackground() {
  const [spot, setSpot] = useState({ x: 55, y: 25 })
  const pointer = useRef({ x: -1000, y: -1000 })
  const networkCanvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const move = (event: MouseEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY }
      if (!coarsePointer) setSpot({ x: event.clientX / window.innerWidth * 100, y: event.clientY / window.innerHeight * 100 })
    }
    const leave = () => { pointer.current = { x: -1000, y: -1000 } }
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseleave', leave)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseleave', leave) }
  }, [])

  useEffect(() => {
    const canvas = networkCanvas.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    let points: NetworkPoint[] = []
    let width = 0
    let height = 0
    let pixelRatio = 1
    let animationFrame = 0
    let previousTime = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      const count = Math.max(20, Math.min(58, Math.round(width * height / (coarsePointer ? 31000 : 25000))))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * .18,
        vy: (Math.random() - .5) * .18,
        radius: 1 + Math.random() * 1.3,
      }))
      draw(0, false)
    }

    const draw = (time: number, animate: boolean) => {
      const elapsed = Math.min(time - previousTime || 16, 40) / 16
      previousTime = time
      context.clearRect(0, 0, width, height)
      context.lineWidth = .8
      context.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--network-color').trim() || 'rgba(153,174,255,.7)'

      if (animate) {
        for (const point of points) {
          point.x += point.vx * elapsed
          point.y += point.vy * elapsed
          if (point.x < -8 || point.x > width + 8) point.vx *= -1
          if (point.y < -8 || point.y > height + 8) point.vy *= -1
        }
      }

      const linkDistance = Math.min(175, Math.max(115, width * .115))
      const mouse = pointer.current
      for (let i = 0; i < points.length; i++) {
        const point = points[i]
        for (let j = i + 1; j < points.length; j++) {
          const other = points[j]
          const dx = other.x - point.x
          const dy = other.y - point.y
          const distance = Math.hypot(dx, dy)
          if (distance < linkDistance) {
            context.globalAlpha = (1 - distance / linkDistance) * .48
            context.beginPath()
            context.moveTo(point.x, point.y)
            context.lineTo(other.x, other.y)
            context.stroke()
          }
        }

        const cursorDistance = Math.hypot(point.x - mouse.x, point.y - mouse.y)
        if (!coarsePointer && cursorDistance < 205) {
          context.globalAlpha = (1 - cursorDistance / 205) * .7
          context.beginPath()
          context.moveTo(point.x, point.y)
          context.lineTo(mouse.x, mouse.y)
          context.stroke()
        }

        context.globalAlpha = cursorDistance < 130 ? .88 : .62
        context.beginPath()
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        context.fillStyle = context.strokeStyle
        context.fill()
      }
      context.globalAlpha = 1
      if (animate) animationFrame = window.requestAnimationFrame(frame)
    }

    const frame = (time: number) => draw(time, true)
    const start = () => { if (!reducedMotion && !animationFrame) animationFrame = window.requestAnimationFrame(frame) }
    const stop = () => { window.cancelAnimationFrame(animationFrame); animationFrame = 0 }
    const visibility = () => { if (document.hidden) stop(); else start() }

    resize()
    start()
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    return () => { stop(); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', visibility) }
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
      <canvas className="neural-network" ref={networkCanvas} />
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
