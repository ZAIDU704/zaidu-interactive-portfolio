import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { categoryById } from '../data/categories'
import CategoryShell from '../components/CategoryShell'
import { BrowserWindow } from '../components/Windows'
import { WebFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'
import { useFinePointer, useReducedMotion } from '../hooks/useEnv'

const cat = categoryById('web-tech')

/** A tiny page that genuinely reflows as you drag the width — responsive design, demonstrated. */
function ResponsiveDemo() {
  const [w, setW] = useState(100)
  const px = Math.round((w / 100) * 1200)
  const cols = w < 48 ? 1 : w < 76 ? 2 : 3
  return (
    <BrowserWindow title={`responsive-demo.html — ${px}px`}>
      <div className="bg-[#080b13] p-3 sm:p-4">
        <div className="mx-auto overflow-hidden rounded-lg border border-white/10 bg-ink transition-[width] duration-150" style={{ width: `${w}%` }}>
          <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2.5">
            <span className="h-3 w-16 rounded bg-accent/70" />
            {w < 48 ? <span className="flex flex-col gap-1" aria-hidden="true"><i className="h-0.5 w-4 bg-white/60" /><i className="h-0.5 w-4 bg-white/60" /><i className="h-0.5 w-4 bg-white/60" /></span>
              : <span className="flex gap-3" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className="h-2 w-8 rounded bg-white/25" />)}</span>}
          </div>
          <div className="p-3">
            <div className="mb-3 h-16 rounded-md bg-gradient-to-br from-electric/40 to-violet/40 sm:h-24" />
            <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-md border border-white/10 bg-white/[0.04] p-2"><i className="mb-1.5 block h-8 rounded bg-white/10" /><i className="block h-1.5 w-3/4 rounded bg-white/20" /></div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 px-1">
          <label htmlFor="rw" className="label shrink-0">Drag to resize</label>
          <input id="rw" type="range" min={30} max={100} value={w} onChange={(e) => setW(Number(e.target.value))} className="scrub min-w-0 flex-1" style={{ ['--p' as string]: `${((w - 30) / 70) * 100}%` }} />
          <span className="w-24 shrink-0 text-right font-mono text-[0.66rem] text-white/50">{cols} col · {px}px</span>
        </div>
      </div>
    </BrowserWindow>
  )
}

const code = [
  ['<', 'section', ' class="', 'grid', '">'],
  ['  <', 'article', ' class="', 'card', '">…</', 'article', '>'],
  ['</', 'section', '>'],
  [''],
  ['.grid', ' { display: grid;'],
  ['  grid-template-columns:'],
  ['    repeat(auto-fit, minmax(16rem, 1fr));'],
  ['  gap: 1rem; }'],
]
const colours = ['text-white/40', 'text-sky-300', 'text-white/40', 'text-amber-200', 'text-white/40', 'text-sky-300', 'text-white/40']

function CodeWindow() {
  return (
    <BrowserWindow title="index.html · style.css — illustrative snippet">
      <pre className="overflow-x-auto p-4 font-mono text-[0.74rem] leading-6" aria-label="Example HTML and CSS for a responsive grid">
        {code.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}>
            {line.map((seg, j) => <span key={j} className={colours[j % colours.length]}>{seg}</span>)}
          </motion.div>
        ))}
      </pre>
    </BrowserWindow>
  )
}

function GitWindow() {
  const lines = [['$', 'git add .'], ['$', 'git commit -m "Update portfolio"'], ['$', 'git push origin main'], ['✓', 'GitHub Pages builds and publishes the site']]
  return (
    <BrowserWindow title="terminal — publishing workflow">
      <div className="space-y-1.5 p-4 font-mono text-[0.74rem]">
        {lines.map(([p, t], i) => (
          <motion.p key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.35 }} className={p === '✓' ? 'text-emerald-300/90' : 'text-white/75'}>
            <span className="mr-2 text-accent">{p}</span>{t}
          </motion.p>
        ))}
      </div>
    </BrowserWindow>
  )
}

/** Three layered windows that tilt together towards the pointer. */
export default function WebTech() {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 90, damping: 20 })
  const sy = useSpring(py, { stiffness: 90, damping: 20 })
  const rY = useTransform(sx, [-1, 1], [-4, 4])
  const rX = useTransform(sy, [-1, 1], [3, -3])
  const tilt = fine && !reduced
  return (
    <CategoryShell cat={cat} fx={<WebFx />}>
      <div
        ref={ref} className="[perspective:1600px]"
        onPointerMove={(e) => { if (!tilt || !ref.current) return; const r = ref.current.getBoundingClientRect(); px.set(((e.clientX - r.left) / r.width) * 2 - 1); py.set(((e.clientY - r.top) / r.height) * 2 - 1) }}
        onPointerLeave={() => { px.set(0); py.set(0) }}
      >
        <motion.div style={tilt ? { rotateX: rX, rotateY: rY, transformStyle: 'preserve-3d' } : undefined} className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:gap-0">
          <Reveal className="relative z-10 lg:[transform:translateZ(0px)]"><ResponsiveDemo /></Reveal>
          <div className="space-y-6 lg:-ml-14 lg:mt-16">
            <Reveal delay={0.15} className="lg:[transform:translateZ(50px)]"><CodeWindow /></Reveal>
            <Reveal delay={0.3} className="lg:ml-12 lg:[transform:translateZ(90px)]"><GitWindow /></Reveal>
          </div>
        </motion.div>
      </div>
      <p className="-mt-8 max-w-2xl text-sm leading-relaxed text-white/45 lg:-mt-12">
        Interactive concept windows: the layout demo above really reflows. The code and terminal windows are illustrative snippets of the fundamentals — HTML structure, CSS grid and a Git → GitHub Pages workflow.
      </p>
    </CategoryShell>
  )
}
