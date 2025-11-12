import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function Starfield({ count = 800 }) {
  const mesh = useRef(null)

  const { positions, particleData } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const data = []
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100
      const speed = 0.001 + Math.random() * 0.003
      const radius = 100 + Math.random() * 50
      const angle = Math.random() * Math.PI * 2
      const height = (Math.random() - 0.5) * 150

      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = height
      pos[i * 3 + 2] = Math.sin(angle) * radius

      data.push({ time, speed, radius, angle, height })
    }
    return { positions: pos, particleData: data }
  }, [count])

  useFrame((state) => {
    if (!mesh.current || !mesh.current.geometry) return
    try {
      const t = state.clock.elapsedTime
      particleData.forEach((particle, i) => {
        const { speed, radius, angle, height } = particle
        const newAngle = angle + t * speed
        const twinkle = Math.sin(t * 2 + i * 0.5) * 0.3 + 0.7

        const newX = Math.cos(newAngle) * radius
        const newY = height + Math.sin(t * 0.2 + i * 0.1) * 5
        const newZ = Math.sin(newAngle) * radius

        const posAttr = mesh.current.geometry.attributes.position
        if (posAttr) posAttr.setXYZ(i, newX, newY, newZ)

        // Note: Points don't have per-vertex opacity by default, so this is guarded
        const opAttr = mesh.current.geometry.attributes.opacity
        if (opAttr) opAttr.setX(i, twinkle)
      })

      const geo = mesh.current.geometry
      if (geo.attributes.position) geo.attributes.position.needsUpdate = true
      if (geo.attributes.opacity) geo.attributes.opacity.needsUpdate = true

      mesh.current.rotation.y += 0.0001
    } catch (e) {
      console.warn('Three.js starfield error:', e)
    }
  })

  return (
    <Points ref={mesh} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#FFFFFF"
        size={1.2}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
        vertexColors={false}
      />
    </Points>
  )
}

function HolographicOrbs() {
  const orb1Ref = useRef()
  const orb2Ref = useRef()
  const orb3Ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (orb1Ref.current) {
      orb1Ref.current.position.x = Math.cos(t * 0.3) * 30
      orb1Ref.current.position.z = Math.sin(t * 0.3) * 30
      orb1Ref.current.position.y = Math.sin(t * 0.5) * 10
    }
    if (orb2Ref.current) {
      orb2Ref.current.position.x = Math.cos(t * 0.2 + Math.PI) * 40
      orb2Ref.current.position.z = Math.sin(t * 0.2 + Math.PI) * 40
      orb2Ref.current.position.y = Math.sin(t * 0.3 + Math.PI) * 15
    }
    if (orb3Ref.current) {
      orb3Ref.current.position.x = Math.cos(t * 0.4 + Math.PI * 2) * 25
      orb3Ref.current.position.z = Math.sin(t * 0.4 + Math.PI * 2) * 25
      orb3Ref.current.position.y = Math.sin(t * 0.6 + Math.PI * 2) * 8
    }
  })

  return (
    <>
      <Sphere ref={orb1Ref} args={[2, 16, 16]} position={[30, 0, 0]}>
        <meshBasicMaterial color="#06D6A0" transparent opacity={0.1} side={THREE.DoubleSide} />
      </Sphere>
      <Sphere ref={orb2Ref} args={[1.5, 16, 16]} position={[-40, 0, 0]}>
        <meshBasicMaterial color="#7209B7" transparent opacity={0.15} side={THREE.DoubleSide} />
      </Sphere>
      <Sphere ref={orb3Ref} args={[1, 16, 16]} position={[0, 0, 25]}>
        <meshBasicMaterial color="#118AB2" transparent opacity={0.12} side={THREE.DoubleSide} />
      </Sphere>
    </>
  )
}

export default function ThreeBackground() {
  return (
    // IMPORTANT: keep it behind and non-interactive
    <div className="fixed inset-0 -z-10 pointer-events-none select-none">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 60], fov: 75 }}
          // Make sure the canvas itself doesn't capture events
          style={{ background: 'transparent', pointerEvents: 'none' }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.2} />
          <pointLight position={[20, 20, 20]} intensity={0.3} color="#06D6A0" />
          <pointLight position={[-20, -20, -20]} intensity={0.2} color="#7209B7" />
          <pointLight position={[0, 30, 0]} intensity={0.25} color="#118AB2" />

          <Starfield count={600} />
          <HolographicOrbs />
        </Canvas>
      </Suspense>
    </div>
  )
}
