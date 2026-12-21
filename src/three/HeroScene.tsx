import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Hero 3D layer (lazy-loaded; only mounted on capable, wide screens).
 *  • a slowly rotating wireframe crystal (full 360° turn) with an inner core
 *  • a gyroscope of thin rings
 *  • ~420 drifting particles
 * Everything leans gently towards the pointer for depth.
 */
type Pointer = React.MutableRefObject<{ x: number; y: number }>

function Particles({ pointer }: { pointer: Pointer }) {
  const ref = useRef<THREE.Points>(null)
  const geo = useMemo(() => {
    const n = 420
    const a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 3 + Math.random() * 7
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      a[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.4
      a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.8
      a[i * 3 + 2] = r * Math.cos(ph) - 3
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(a, 3))
    return g
  }, [])
  useFrame((_, dt) => {
    const p = ref.current
    if (!p) return
    p.rotation.y += dt * 0.02
    p.rotation.x += (pointer.current.y * 0.08 - p.rotation.x) * 0.03
  })
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.035} color="#7ee7f7" transparent opacity={0.65} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Crystal({ pointer }: { pointer: Pointer }) {
  const g = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.5, 1)), [])
  useFrame((_, dt) => {
    if (!g.current || !inner.current) return
    g.current.rotation.y += dt * 0.28 // continuous 360° rotation
    g.current.rotation.x += (pointer.current.y * 0.5 - g.current.rotation.x * 0.0) * dt * 0.4
    g.current.position.x += (3.1 + pointer.current.x * 0.35 - g.current.position.x) * 0.04
    g.current.position.y += (0.25 - pointer.current.y * 0.25 - g.current.position.y) * 0.04
    inner.current.rotation.y -= dt * 0.5
    inner.current.rotation.z += dt * 0.3
  })
  return (
    <group ref={g} position={[3.1, 0.25, -1.6]}>
      <lineSegments geometry={edges}><lineBasicMaterial color="#38bdf8" transparent opacity={0.8} /></lineSegments>
      <mesh><icosahedronGeometry args={[1.5, 1]} /><meshBasicMaterial color="#2f7bff" transparent opacity={0.07} /></mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.95} />
      </mesh>
    </group>
  )
}

function Gyro({ pointer }: { pointer: Pointer }) {
  const g = useRef<THREE.Group>(null)
  const r1 = useRef<THREE.Mesh>(null)
  const r2 = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    if (!g.current || !r1.current || !r2.current) return
    r1.current.rotation.x += dt * 0.5
    r2.current.rotation.y += dt * 0.38
    g.current.position.x += (4.6 - pointer.current.x * 0.5 - g.current.position.x) * 0.04
    g.current.position.y += (-1.5 + pointer.current.y * 0.3 - g.current.position.y) * 0.04
  })
  return (
    <group ref={g} position={[4.6, -1.5, -2.4]}>
      <mesh ref={r1}><torusGeometry args={[0.95, 0.012, 8, 90]} /><meshBasicMaterial color="#22d3ee" transparent opacity={0.75} /></mesh>
      <mesh ref={r2} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.65, 0.012, 8, 90]} /><meshBasicMaterial color="#8b5cf6" transparent opacity={0.8} /></mesh>
      <mesh><sphereGeometry args={[0.09, 16, 16]} /><meshBasicMaterial color="#ffffff" /></mesh>
    </group>
  )
}

export default function HeroScene({ active, pointer }: { active: boolean; pointer: Pointer }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Particles pointer={pointer} />
      <Crystal pointer={pointer} />
      <Gyro pointer={pointer} />
    </Canvas>
  )
}
