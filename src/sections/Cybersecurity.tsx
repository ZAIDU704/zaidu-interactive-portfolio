import { useEffect, useRef, useState } from 'react'
import { categoryById } from '../data/categories'
import CategoryShell from '../components/CategoryShell'
import { CyberFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'
import { useInView, useReducedMotion } from '../hooks/useEnv'

const cat = categoryById('cybersecurity')

const script = [
  { c: true, t: 'whoami' }, { t: 'learner' },
  { c: true, t: 'ip -brief addr' }, { t: 'lo      UNKNOWN   127.0.0.1/8' }, { t: 'eth0    UP        192.168.1.20/24' },
  { c: true, t: 'ping -c 2 127.0.0.1' }, { t: '2 packets transmitted, 2 received, 0% packet loss' },
  { c: true, t: 'sudo apt update && sudo apt upgrade' }, { t: '# keeping systems updated is basic security hygiene' },
]

/** Safe, local-only commands typed out; purely illustrative. */
function Terminal() {
  const box = useRef<HTMLDivElement>(null)
  const seen = useInView(box, '0px')
  const reduced = useReducedMotion()
  const [lines, setLines] = useState<string[]>(reduced ? script.map((s) => (s.c ? '$ ' : '') + s.t) : [])
  const [typing, setTyping] = useState('')
  useEffect(() => {
    if (reduced || !seen) return
    let alive = true
    ;(async () => {
      const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
      while (alive) {
        setLines([])
        for (const s of script) {
          if (!alive) return
          if (s.c) {
            for (let i = 1; i <= s.t.length; i++) { if (!alive) return; setTyping('$ ' + s.t.slice(0, i)); await sleep(38) }
            await sleep(260); setTyping(''); setLines((l) => [...l, '$ ' + s.t])
          } else { await sleep(220); setLines((l) => [...l, s.t]) }
        }
        await sleep(4500)
      }
    })()
    return () => { alive = false }
  }, [seen, reduced])
  return (
    <div ref={box} className="overflow-hidden rounded-xl border border-white/12 bg-black/70 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /><i className="h-2.5 w-2.5 rounded-full bg-white/20" /></span>
        <span className="label">terminal · simulated</span>
      </div>
      <div className="h-[17.5rem] overflow-hidden p-4 font-mono text-[0.76rem] leading-6 text-white/75" role="img" aria-label="Simulated terminal showing safe, local Linux commands such as whoami, ip, ping and apt update">
        {lines.map((l, i) => <p key={i} className={l.startsWith('$') ? 'text-accent' : l.startsWith('#') ? 'text-white/40' : ''}>{l}</p>)}
        {typing && <p className="caret text-accent">{typing}</p>}
      </div>
      <p className="border-t border-white/[0.08] px-4 py-2.5 text-[0.7rem] text-white/40">Illustrative demo of safe, local Linux commands — no real system or network is involved.</p>
    </div>
  )
}

function NetworkMap() {
  const nodes = [[60, 70], [60, 230], [340, 70], [340, 230], [200, 40], [200, 260]]
  return (
    <div className="surface relative flex h-full min-h-[20rem] flex-col p-5">
      <p className="label mb-2">Network basics — devices, router, internet</p>
      <svg viewBox="0 0 400 300" className="h-full w-full flex-1" role="img" aria-label="Diagram of several devices connected through a central router to the internet">
        {nodes.map(([x, y], i) => <line key={i} x1="200" y1="150" x2={x} y2={y} stroke="rgb(var(--accent))" strokeOpacity="0.5" className="dash-flow" strokeWidth="1.4" />)}
        <circle cx="200" cy="150" r="30" fill="#0b1018" stroke="rgb(var(--accent))" strokeWidth="1.6" />
        <circle cx="200" cy="150" r="30" fill="none" stroke="rgb(var(--accent))" style={{ transformOrigin: '200px 150px', animation: 'ping-ring 2.6s ease-out infinite' }} />
        <text x="200" y="154" textAnchor="middle" className="fill-white font-mono" fontSize="11">ROUTER</text>
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 22} y={y - 14} width="44" height="28" rx="6" fill="#0b1018" stroke="rgba(255,255,255,0.3)" />
            <text x={x} y={y + 4} textAnchor="middle" className="fill-white/70 font-mono" fontSize="9">{i === 4 ? 'WEB' : i === 5 ? 'WAN' : `PC ${i + 1}`}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

const hygiene = [
  ['Unique passwords', 'One strong password per account, kept in a password manager.'],
  ['Two-factor sign-in', 'A second step stops most account takeovers.'],
  ['Spot phishing', 'Check the sender and link before clicking or replying.'],
  ['Keep systems updated', 'Updates close known security holes.'],
]

export default function Cybersecurity() {
  return (
    <CategoryShell cat={cat} fx={<CyberFx />}>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <Reveal><Terminal /></Reveal>
        <Reveal delay={0.12}><NetworkMap /></Reveal>
      </div>
      <div>
        <Reveal className="label mb-5">Security awareness essentials</Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hygiene.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} y={28} className="surface group relative overflow-hidden p-5 transition duration-500 hover:border-accent/60">
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition duration-700 group-hover:scale-x-100" />
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <p className="mt-2 font-display text-lg font-medium text-white">{t}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </CategoryShell>
  )
}
