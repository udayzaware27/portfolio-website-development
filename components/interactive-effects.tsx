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
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let width = 0
    let height = 0
    let visible = true
    const target = { x: -500, y: -500 }
    const cursor = { x: -500, y: -500 }
    let points: { x: number; y: number; phase: number; speed: number }[] = []

    function resize() {
      if (!canvas || !context) return
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      points = Array.from({ length: Math.min(34, Math.max(14, Math.floor(width * height / 36000))) }, () => ({ x: Math.random() * width, y: Math.random() * height, phase: Math.random() * Math.PI * 2, speed: .5 + Math.random() * .6 }))
    }
    function move(event: PointerEvent) {
      target.x = event.clientX
      target.y = event.clientY
    }
    function leave() { target.x = -500; target.y = -500 }
    function draw(time: number) {
      if (!context) return
      context.clearRect(0, 0, width, height)
      cursor.x += (target.x - cursor.x) * .055
      cursor.y += (target.y - cursor.y) * .055
      const glow = context.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, 260)
      glow.addColorStop(0, 'rgba(255,118,93,.065)')
      glow.addColorStop(1, 'rgba(255,118,93,0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)
      context.save()
      context.beginPath()
      context.arc(cursor.x, cursor.y, 180, 0, Math.PI * 2)
      context.clip()
      context.strokeStyle = 'rgba(255,118,93,.035)'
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
        return { x: point.x + Math.sin(drift) * 8 + (distance ? dx / distance * force : 0) + (cursor.x / width - .5) * 4, y: point.y + Math.cos(drift) * 8 + (distance ? dy / distance * force : 0) + (cursor.y / height - .5) * 4 }
      })
      positions.forEach((point, i) => {
        context.fillStyle = 'rgba(255,144,120,.35)'
        context.beginPath()
        context.arc(point.x, point.y, 1.1, 0, Math.PI * 2)
        context.fill()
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
      if (!motion.matches && pointer.matches && visible) {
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
    pointer.addEventListener('change', configure)
    configure()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', visibility)
      motion.removeEventListener('change', configure)
      pointer.removeEventListener('change', configure)
    }
  }, [])

  return <canvas ref={canvasRef} className="interactive-atmosphere" aria-hidden="true" />
}
