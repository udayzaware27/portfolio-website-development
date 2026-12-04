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
    let pointerActive = false
    let glowOpacity = 0
    const target = { x: -500, y: -500 }
    const cursor = { x: -500, y: -500 }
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
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      if (!pointerActive && glowOpacity < .01) {
        cursor.x = event.clientX
        cursor.y = event.clientY
      }
      pointerActive = true
      target.x = event.clientX
      target.y = event.clientY
    }
    function leave() { pointerActive = false }
    function draw(time: number) {
      if (!context) return
      context.clearRect(0, 0, width, height)
      cursor.x += (target.x - cursor.x) * .055
      cursor.y += (target.y - cursor.y) * .055
      glowOpacity += ((pointerActive ? 1 : 0) - glowOpacity) * .08
      const glow = context.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, 60)
      glow.addColorStop(0, `rgba(255,120,46,${.24 * glowOpacity})`)
      glow.addColorStop(.35, `rgba(255,120,46,${.13 * glowOpacity})`)
      glow.addColorStop(1, 'rgba(255,120,46,0)')
      context.fillStyle = glow
      context.fillRect(cursor.x - 60, cursor.y - 60, 120, 120)
      context.save()
      context.beginPath()
      context.arc(cursor.x, cursor.y, 120, 0, Math.PI * 2)
      context.clip()
      context.strokeStyle = `rgba(255,120,46,${.025 * glowOpacity})`
      context.lineWidth = .5
      context.beginPath()
      const gridOffsetX = (cursor.x * .015) % 48
      const gridOffsetY = (cursor.y * .015) % 48
      for (let x = gridOffsetX; x < width; x += 48) { context.moveTo(x, 0); context.lineTo(x, height) }
      for (let y = gridOffsetY; y < height; y += 48) { context.moveTo(0, y); context.lineTo(width, y) }
      context.stroke()
      context.restore()
      const positions = points.map(point => {
        const drift = time * .00015 * point.speed + point.phase
        const dx = point.x - cursor.x
        const dy = point.y - cursor.y
        const distance = Math.hypot(dx, dy)
        const force = Math.max(0, 1 - distance / 180) * 12
        return { x: point.x + Math.sin(drift) * 8 + (distance ? dx / distance * force * glowOpacity : 0), y: point.y + Math.cos(drift * .8) * 10 + (distance ? dy / distance * force * glowOpacity : 0) }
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
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', visibility)
    motion.addEventListener('change', configure)
    configure()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', visibility)
      motion.removeEventListener('change', configure)
    }
  }, [])

  return <canvas ref={canvasRef} className="interactive-atmosphere" aria-hidden="true" />
}
