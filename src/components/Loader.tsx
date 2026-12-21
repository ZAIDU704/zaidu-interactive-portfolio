import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { imgUrl } from '../lib/assets'

/**
 * Short cinematic intro (≈1.6 s). The counter reflects REAL loading: fonts + the hero portrait.
 * Skipped for reduced-motion visitors and on repeat visits in the same session.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    let alive = true
    const start = performance.now()
    const MIN = 1300
    let loaded = 0
    const bump = () => { loaded++ }
    document.fonts?.ready.then(bump, bump)
    const img = new Image()
    img.onload = bump; img.onerror = bump
    img.src = imgUrl(profile.portrait.stem, 900)
    const timer = window.setTimeout(() => { loaded = 99 }, 3500) // never block longer than 3.5 s

    const tick = () => {
      if (!alive) return
      const t = Math.min(1, (performance.now() - start) / MIN)
      const real = loaded >= 2 ? 1 : loaded === 1 ? 0.7 : 0.35
      const p = Math.min(t, real)
      setN(Math.round(p * 100))
      if (t >= 1 && loaded >= 2) { setN(100); window.setTimeout(onDone, 250); return }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    return () => { alive = false; clearTimeout(timer) }
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[200] grid place-items-center bg-ink"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      role="status" aria-live="polite" aria-label="Loading portfolio"
    >
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
      <div className="relative w-[min(86vw,560px)]">
        <p className="label mb-5 flex items-center justify-between"><span>Portfolio</span><span className="tabular-nums text-white/80">{String(n).padStart(3, '0')}</span></p>
        <div className="overflow-hidden">
          <motion.h1
            className="h-display text-[clamp(2.4rem,9vw,4.6rem)]"
            initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >{profile.name}</motion.h1>
        </div>
        <div className="mt-6 h-px w-full overflow-hidden bg-white/10">
          <div className="h-full bg-gradient-to-r from-electric via-cyan to-violet transition-[width] duration-200" style={{ width: `${n}%` }} />
        </div>
        <p className="label mt-4">{profile.headline}</p>
      </div>
    </motion.div>
  )
}
