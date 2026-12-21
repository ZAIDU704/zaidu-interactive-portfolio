import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export interface Spin { rotY: number; rotX: number; vel: number; dragging: boolean }

/** Interactive 3D neural network: auto-rotates a full 360°, drag to spin it yourself. */
function Net({ spin }: { spin: React.MutableRefObject<Spin> }) {
  const group = useRef<THREE.Group>(null)
  const pulses = useRef<THREE.Mesh[]>([])
  const { nodes, edges, lines } = useMemo(() => {
    const layers = [5, 8, 8, 4]
    const nodes: THREE.Vector3[][] = layers.map((n, li) =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + li
        const r = 0.7 + (n / 8) * 0.9
        return new THREE.Vector3((li - 1.5) * 1.55, Math.sin(a) * r, Math.cos(a) * r)
      }),
    )
    const edges: [THREE.Vector3, THREE.Vector3][] = []
    for (let l = 0; l < nodes.length - 1; l++)
      for (const a of nodes[l]) for (const b of nodes[l + 1]) if (Math.random() < 0.45) edges.push([a, b])
    const pts: THREE.Vector3[] = edges.flatMap(([a, b]) => [a, b])
    return { nodes, edges, lines: new THREE.BufferGeometry().setFromPoints(pts) }
  }, [])
  const picks = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ e: Math.floor((i * 7.3) % edges.length), off: i / 16 })), [edges])

  useFrame(({ clock }, dt) => {
    const g = group.current
    if (!g) return
    const s = spin.current
    if (!s.dragging) { s.vel *= 0.95; s.rotY += dt * 0.35 + s.vel } // auto 360° turn + inertia
    g.rotation.y = s.rotY
    g.rotation.x += (s.rotX - g.rotation.x) * 0.1
    const t = clock.elapsedTime
    pulses.current.forEach((m, i) => {
      const { e, off } = picks[i]
      const [a, b] = edges[e]
      const p = (t * 0.45 + off) % 1
      m.position.lerpVectors(a, b, p)
      m.scale.setScalar(0.6 + Math.sin(p * Math.PI) * 0.8)
    })
  })

  return (
    <group ref={group}>
      <lineSegments geometry={lines}><lineBasicMaterial color="#8b7cf6" transparent opacity={0.28} /></lineSegments>
      {nodes.flat().map((p, i) => (
        <mesh key={i} position={p}><sphereGeometry args={[0.085, 14, 14]} /><meshBasicMaterial color={i % 3 === 0 ? '#22d3ee' : '#b9a2fb'} /></mesh>
      ))}
      {picks.map((_, i) => (
        <mesh key={i} ref={(m) => { if (m) pulses.current[i] = m }}><sphereGeometry args={[0.06, 10, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
      ))}
    </group>
  )
}

export default function NeuralNet({ spin, active }: { spin: React.MutableRefObject<Spin>; active: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 0, 6.2], fov: 48 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }} aria-hidden="true">
      <Net spin={spin} />
    </Canvas>
  )
}
