'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export default function InteractiveEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | undefined
    const configure = () => {
      lenis?.destroy()
      lenis = preference.matches ? undefined : new Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, anchors: true })
    }
    configure()
    preference.addEventListener('change', configure)
    return () => {
      preference.removeEventListener('change', configure)
      lenis?.destroy()
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let width = 0
    let height = 0
    let visible = !document.hidden
    const colors = ['255,120,46', '56,217,232', '167,139,250', '96,165,250', '255,255,255']
    let points: { x: number; y: number; phase: number; speed: number; size: number; opacity: number; color: string; glow: boolean }[] = []

    function resize() {
      if (!canvas || !context) return
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = width < 768 ? Math.min(12, Math.max(7, Math.floor(width * height / 44000))) : Math.min(34, Math.max(16, Math.floor(width * height / 30000)))
      points = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        phase: Math.random() * Math.PI * 2,
        speed: .5 + Math.random() * .6,
        size: .7 + Math.random() * 1.1,
        opacity: .22 + Math.random() * .25,
        color: colors[index % colors.length],
        glow: index % 7 === 0,
      }))
    }
    function draw(time: number) {
      if (!context) return
      context.clearRect(0, 0, width, height)
      const positions = points.map(point => {
        const drift = time * .00015 * point.speed + point.phase
        return { x: point.x + Math.sin(drift) * 8, y: point.y + Math.cos(drift * .8) * 10 }
      })
      positions.forEach((point, i) => {
        const particle = points[i]
        const opacity = particle.opacity * (.65 + .35 * Math.sin(time * .0006 * particle.speed + particle.phase))
        context.fillStyle = `rgba(${particle.color},${opacity})`
        if (particle.glow) {
          context.shadowColor = `rgba(${particle.color},${opacity})`
          context.shadowBlur = 5
        }
        context.beginPath()
        context.arc(point.x, point.y, particle.size, 0, Math.PI * 2)
        context.fill()
        context.shadowBlur = 0
        for (let j = i + 1; j < positions.length; j++) {
          const other = positions[j]
          const distance = Math.hypot(point.x - other.x, point.y - other.y)
          if (distance < 115) {
            context.strokeStyle = `rgba(255,118,93,${(1 - distance / 115) * .11})`
            context.lineWidth = .6
            context.beginPath()
            context.moveTo(point.x, point.y)
            context.lineTo(other.x, other.y)
            context.stroke()
          }
        }
      })
      frame = requestAnimationFrame(draw)
    }
    function configure() {
      cancelAnimationFrame(frame)
      context?.clearRect(0, 0, width, height)
      if (!motion.matches && visible) {
        resize()
        frame = requestAnimationFrame(draw)
      }
    }
    function visibility() { visible = !document.hidden; configure() }
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', visibility)
    motion.addEventListener('change', configure)
    configure()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', visibility)
      motion.removeEventListener('change', configure)
    }
  }, [])

  return <canvas ref={canvasRef} className="interactive-atmosphere" aria-hidden="true" />
}
