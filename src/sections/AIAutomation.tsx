import { lazy, Suspense, useRef } from 'react'
import { categoryById } from '../data/categories'
import CategoryShell, { Steps } from '../components/CategoryShell'
import { AIFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'
import { use3DCapable, useInView } from '../hooks/useEnv'
import type { Spin } from '../three/NeuralNet'

const NeuralNet = lazy(() => import('../three/NeuralNet'))
const cat = categoryById('ai-automation')

/** Lightweight SVG stand-in for phones, reduced-motion and low-power devices. */
function NeuralFallback() {
  const L = [[1, 2, 3, 4], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [1, 2, 3]]
  const X = (l: number) => 60 + l * 120
  const Y = (l: number, i: number) => 160 - (L[l].length - 1) * 22 + i * 44
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Simple diagram of a neural network with four layers of connected nodes">
      {L.slice(0, -1).flatMap((layer, l) => layer.flatMap((_, i) => L[l + 1].map((_, j) => (
        <line key={`${l}-${i}-${j}`} x1={X(l)} y1={Y(l, i)} x2={X(l + 1)} y2={Y(l + 1, j)} stroke="#8b7cf6" strokeOpacity="0.22" />
      ))))}
      {L.flatMap((layer, l) => layer.map((_, i) => (
        <circle key={`${l}-${i}`} cx={X(l)} cy={Y(l, i)} r="6" fill={(l + i) % 3 === 0 ? '#22d3ee' : '#b9a2fb'} style={{ animation: `pulse-dot 2.4s ${((l * 5 + i) % 7) * 0.3}s infinite`, transformOrigin: `${X(l)}px ${Y(l, i)}px` }} />
      )))}
    </svg>
  )
}

function Interactive() {
  const box = useRef<HTMLDivElement>(null)
  const spin = useRef<Spin>({ rotY: 0, rotX: 0, vel: 0, dragging: false })
  const capable = use3DCapable(640)
  const inView = useInView(box, '50px')
  let last = 0
  return (
    <div
      ref={box}
      className="glass relative h-[22rem] touch-pan-y cursor-grab select-none overflow-hidden rounded-2xl active:cursor-grabbing sm:h-[30rem]"
      onPointerDown={(e) => { spin.current.dragging = true; last = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => { const s = spin.current; if (!s.dragging) return; const dx = e.clientX - last; last = e.clientX; s.rotY += dx * 0.012; s.vel = dx * 0.004; s.rotX = Math.max(-0.7, Math.min(0.7, s.rotX + (e.movementY || 0) * 0.004)) }}
      onPointerUp={() => { spin.current.dragging = false }} onPointerCancel={() => { spin.current.dragging = false }}
    >
      <div className="absolute inset-0 grid place-items-center p-6">
        {capable ? <Suspense fallback={<NeuralFallback />}><div className="h-full w-full"><NeuralNet spin={spin} active={inView} /></div></Suspense> : <NeuralFallback />}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
        <span className="label">Neural network — concept</span>
        {capable && <span className="label flex items-center gap-2"><span className="rounded-full border border-white/20 px-2 py-0.5 text-white/80">360°</span>Drag to rotate</span>}
      </div>
    </div>
  )
}

export default function AIAutomation() {
  return (
    <CategoryShell cat={cat} fx={<AIFx />}>
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <Reveal><Interactive /></Reveal>
        <Steps
          caption="AI-assisted creative process — concept"
          steps={[
            { t: 'Idea', d: 'Start with a clear goal and audience.' },
            { t: 'Prompt', d: 'Ask ChatGPT or Gemini for options and angles.' },
            { t: 'Generate', d: 'Draft copy, scripts, captions or visuals.' },
            { t: 'Review', d: 'Check facts, tone and quality by hand.' },
            { t: 'Refine & publish', d: 'Edit, finish and share. The human stays in charge.' },
          ]}
        />
      </div>
    </CategoryShell>
  )
}
