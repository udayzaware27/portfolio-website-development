'use client'

import { Component, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MathUtils, type Group } from 'three'
import { Pause, Play, RotateCcw } from 'lucide-react'

const accent = '#8beb5f'
const barHeights = [0.42, 0.68, 0.52, 0.94, 0.73, 1.08, 0.8]
const fallbackPoints = Array.from({ length: 76 }, (_, index) => {
  const angle = index * 2.39996
  const radius = 8 + (index % 9) * 4.2
  return {
    left: `${50 + Math.cos(angle) * radius}%`,
    top: `${45 + Math.sin(angle) * radius}%`,
    depth: `${(index % 5 - 2) * 10}px`,
  }
})

function CSSDataField({ autoRotate }: { autoRotate: boolean }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const drag = useRef<{ pointerId: number; x: number; y: number; rotationX: number; rotationY: number } | null>(null)

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, rotationX: rotation.x, rotationY: rotation.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (!start || start.pointerId !== event.pointerId) return
    setRotation({
      x: Math.max(-35, Math.min(35, start.rotationX + (event.clientY - start.y) * 0.3)),
      y: start.rotationY + (event.clientX - start.x) * 0.3,
    })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const step = 8
    setRotation(current => ({
      x: Math.max(-35, Math.min(35, current.x + (event.key === 'ArrowDown' ? step : event.key === 'ArrowUp' ? -step : 0))),
      y: current.y + (event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0),
    }))
  }

  function endDrag() {
    drag.current = null
  }

  const rotationStyle = {
    '--field-rotation-x': `${rotation.x}deg`,
    '--field-rotation-y': `${rotation.y}deg`,
  } as CSSProperties

  return (
    <div
      className="scene-fallback-interaction"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
      role="group"
      tabIndex={0}
      aria-label="Interactive 3D data field. Drag or use arrow keys to rotate it."
    >
      <span className="sr-only">Drag the data field or use the arrow keys to rotate it.</span>
      <div className={`fallback-spin-wrap${autoRotate ? ' is-rotating' : ''}`}>
        <div className="fallback-object" style={rotationStyle}>
          <div className="fallback-orbit fallback-orbit-one" />
          <div className="fallback-orbit fallback-orbit-two" />
          <div className="fallback-sphere" />
          {fallbackPoints.map((point, index) => (
            <i className="fallback-data-point" key={index} style={{ left: point.left, top: point.top, transform: `translateZ(${point.depth})` }} />
          ))}
          <div className="fallback-bars">
            {barHeights.map((height, index) => <i key={index} className={index === 3 ? 'is-featured' : undefined} style={{ height: `${height * 76}%` }} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

function DataField({ autoRotate }: { autoRotate: boolean }) {
  const field = useRef<Group>(null)
  const positions = useMemo(() => {
    const count = 260
    const values = new Float32Array(count * 3)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let index = 0; index < count; index += 1) {
      const y = 1 - (index / (count - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const angle = goldenAngle * index
      values[index * 3] = Math.cos(angle) * radius * 1.14
      values[index * 3 + 1] = y * 1.14
      values[index * 3 + 2] = Math.sin(angle) * radius * 1.14
    }

    return values
  }, [])

  useFrame(({ pointer, clock }, delta) => {
    if (!field.current) return
    const spin = autoRotate ? clock.elapsedTime * 0.12 : 0
    field.current.rotation.y = MathUtils.damp(field.current.rotation.y, spin + pointer.x * 0.18, 2, delta)
    field.current.rotation.x = MathUtils.damp(field.current.rotation.x, -pointer.y * 0.12, 2, delta)
  })

  return (
    <group ref={field}>
      <mesh>
        <icosahedronGeometry args={[1.14, 2]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.19} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={accent} size={0.025} sizeAttenuation transparent opacity={0.9} />
      </points>
      <mesh rotation={[0.76, 0.15, 0.3]}>
        <torusGeometry args={[1.5, 0.009, 8, 160]} />
        <meshBasicMaterial color="#eef1f5" transparent opacity={0.38} />
      </mesh>
      <mesh rotation={[1.12, -0.4, -0.15]}>
        <torusGeometry args={[1.76, 0.006, 8, 160]} />
        <meshBasicMaterial color={accent} transparent opacity={0.56} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.4} roughness={0.3} />
      </mesh>
      {barHeights.map((height, index) => (
        <mesh key={index} position={[(index - 3) * 0.22, -1.56 + height / 2, 0.12]}>
          <boxGeometry args={[0.13, height, 0.12]} />
          <meshStandardMaterial
            color={index === 3 ? accent : '#9ba3ae'}
            emissive={index === 3 ? accent : '#9ba3ae'}
            emissiveIntensity={index === 3 ? 0.42 : 0.06}
            metalness={0.62}
            roughness={0.32}
          />
        </mesh>
      ))}
    </group>
  )
}

class WebGLErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFailure()
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export default function Hero3DScene() {
  const prefersReducedMotion = useReducedMotion()
  const [rotationOverride, setRotationOverride] = useState<boolean | null>(null)
  const [webGLFailed, setWebGLFailed] = useState(false)
  const autoRotate = rotationOverride ?? prefersReducedMotion !== true
  const useWebGL = process.env.NODE_ENV === 'production' && !webGLFailed

  return (
    <section className="hero-scene-panel" aria-label="Interactive three-dimensional data visualization">
      <div className="hero-scene-canvas" aria-hidden={useWebGL ? true : undefined}>
        {useWebGL ? (
          <WebGLErrorBoundary onFailure={() => setWebGLFailed(true)} fallback={<CSSDataField autoRotate={autoRotate} />}>
            <Canvas camera={{ position: [0, 0, 6.2], fov: 36 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
              <ambientLight intensity={0.9} />
              <pointLight position={[3, 2, 4]} color={accent} intensity={18} />
              <pointLight position={[-4, -2, -3]} color="#eef1f5" intensity={8} />
              <DataField autoRotate={autoRotate} />
              <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.65} />
            </Canvas>
          </WebGLErrorBoundary>
        ) : <CSSDataField autoRotate={autoRotate} />}
      </div>
      <div className="scene-topline" aria-hidden="true">
        <span><i /> LIVE DATA FIELD</span>
        <span>FIG. 01 / 3D</span>
      </div>
      <div className="scene-axis-label scene-axis-label-x" aria-hidden="true">x <b>0.84</b></div>
      <div className="scene-axis-label scene-axis-label-y" aria-hidden="true">y <b>1.12</b></div>
      <div className="scene-caption">
        <div>
          <span className="scene-caption-kicker font-mono">SIGNAL / STRUCTURE / STORY</span>
          <p>Finding shape<br />in the <em>noise.</em></p>
        </div>
        <button
          className="scene-motion-toggle"
          type="button"
          onClick={() => setRotationOverride(!autoRotate)}
          aria-pressed={autoRotate}
          aria-label={autoRotate ? 'Pause automatic 3D rotation' : 'Resume automatic 3D rotation'}
        >
          {autoRotate ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          <span>{autoRotate ? 'PAUSE' : 'PLAY'}</span>
        </button>
      </div>
      <div className="scene-hint" aria-hidden="true"><RotateCcw /> DRAG TO EXPLORE</div>
    </section>
  )
}
