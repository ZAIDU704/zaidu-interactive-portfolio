import { lazy, Suspense, useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll as useFramerScroll, useSpring, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import { categories } from '../data/categories'
import { imgUrl } from '../lib/assets'
import { useScroll } from '../lib/scroll'
import { use3DCapable, useFinePointer, useInView, useReducedMotion } from '../hooks/useEnv'
import { SplitText } from './Reveal'
import Icon from './Icon'

const HeroScene = lazy(() => import('../three/HeroScene'))
const EASE = [0.16, 1, 0.3, 1] as const

const chips = [
  { t: 'Marketing', cls: 'left-[-6%] top-[16%]', d: 1.2 },
  { t: 'Design', cls: 'right-[-4%] top-[8%]', d: -0.9 },
  { t: 'Video', cls: 'left-[-10%] top-[48%]', d: -1.5 },
  { t: 'Web', cls: 'right-[-8%] top-[40%]', d: 1 },
  { t: 'Cyber', cls: 'left-[-2%] bottom-[16%]', d: 0.8 },
  { t: 'AI', cls: 'right-[0%] bottom-[12%]', d: -1.2 },
]

export default function Hero({ ready }: { ready: boolean }) {
  const { scrollTo } = useScroll()
  const ref = useRef<HTMLElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const capable = use3DCapable(900)
  const inView = useInView(ref, '0px')

  // mouse-responsive parallax (desktop)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 18 })
  const sy = useSpring(my, { stiffness: 70, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], [-5, 5])
  const rotX = useTransform(sy, [-1, 1], [4, -4])
  const shiftX = useTransform(sx, [-1, 1], [-14, 14])
  const chipX = useTransform(sx, [-1, 1], [22, -22])
  const chipY = useTransform(sy, [-1, 1], [14, -14])
  const bgText = useTransform(sx, [-1, 1], [30, -30])

  // scroll-linked: the portrait drifts, the copy lifts and fades as you leave the hero
  const { scrollYProgress } = useFramerScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    if (!fine || reduced) return
    const move = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      pointer.current = { x, y }
      mx.set(x); my.set(y)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine, reduced, mx, my])

  const vis = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 26 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  })

  return (
    <section id="top" ref={ref} className="relative isolate min-h-[100svh] overflow-hidden pt-20" aria-label="Introduction">
      {/* atmosphere */}
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
      {capable ? (
        <div className="absolute inset-0 -z-[5]" aria-hidden="true">
          <Suspense fallback={null}><HeroScene active={inView && ready} pointer={pointer} /></Suspense>
        </div>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-[5] overflow-hidden">
          <div className="floaty absolute right-[8%] top-[18%] h-40 w-40 rotate-12 rounded-3xl border border-cyan/30 bg-cyan/5 sm:h-56 sm:w-56" />
          <div className="floaty absolute bottom-[22%] left-[4%] h-24 w-24 rounded-full border border-violet/40" style={{ animationDelay: '-2s' }} />
          <div className="spin-slow absolute right-[-6%] top-[40%] h-64 w-64 rounded-full border border-dashed border-electric/30" />
        </div>
      )}

      <div className="wrap relative grid min-h-[calc(100svh-5rem)] items-center gap-4 pb-28 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
        {/* ── copy ── */}
        <motion.div style={reduced ? undefined : { y: copyY, opacity: fade }} className="relative z-10 order-2 -mt-24 lg:order-1 lg:mt-0">
          <motion.p {...vis(0.1)} className="label-accent mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />Portfolio · {profile.location.split(',')[0]}
          </motion.p>
          <h1 className="h-display text-[clamp(3rem,7.6vw,8.2rem)]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true" className="block"><SplitText as="span" text="Bilal Ahmad" immediate ready={ready} delay={0.1} className="block" /></span>
            <span aria-hidden="true" className="block"><SplitText as="span" text="Dar" immediate ready={ready} delay={0.3} className="block" wordClass="bg-gradient-to-r from-cyan-soft to-violet-soft bg-clip-text text-transparent" /></span>
          </h1>
          <motion.p {...vis(0.7)} className="mt-6 max-w-xl font-display text-[clamp(1.15rem,2vw,1.6rem)] font-medium leading-snug tracking-tight text-white">
            {profile.headline}
          </motion.p>
          <motion.p {...vis(0.85)} className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-white/60">{profile.intro}</motion.p>
          <motion.div {...vis(1)} className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-solid" onClick={() => scrollTo('work')}>Explore My Work<Icon name="arrowDown" className="h-4 w-4" /></button>
            <button type="button" className="btn btn-line" onClick={() => scrollTo('contact')}>Contact Me<Icon name="arrow" className="h-4 w-4" /></button>
          </motion.div>
          <motion.p {...vis(1.15)} className="label mt-9 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2"><Icon name="cap" className="h-4 w-4 text-accent" />BCA · University of Kashmir</span>
            <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-accent" />{profile.location.split(',').slice(0, 2).join(',')}</span>
          </motion.p>
        </motion.div>

        {/* ── portrait ── */}
        <motion.div style={reduced ? undefined : { y: portraitY }} className="relative order-1 mx-auto w-[min(88vw,30rem)] lg:order-2 lg:w-full lg:max-w-[34rem]">
          <motion.div
            className="relative"
            style={reduced || !fine ? undefined : { rotateX: rotX, rotateY: rotY, x: shiftX, transformPerspective: 1100 }}
            initial={reduced ? false : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, scale: 1.06 }}
            animate={ready ? { clipPath: 'inset(-20% -30% 0% -30%)', opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.7, ease: EASE, delay: 0.15 }}
          >
            {/* depth layers behind the portrait */}
            <motion.span aria-hidden="true" style={reduced ? undefined : { x: bgText }} className="outline-text pointer-events-none absolute -left-[4%] top-[4%] select-none whitespace-nowrap font-display text-[clamp(4rem,11vw,9rem)] font-bold leading-none tracking-tighter">CREATE</motion.span>
            <div aria-hidden="true" className="spin-slow absolute left-1/2 top-[52%] h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" style={{ background: 'conic-gradient(from 0deg, transparent 0 70%, rgb(var(--accent) / 0.35) 100%)', maskImage: 'radial-gradient(closest-side, transparent 96%, #000 97%)', WebkitMaskImage: 'radial-gradient(closest-side, transparent 96%, #000 97%)' }} />
            <div aria-hidden="true" className="absolute left-1/2 top-[55%] h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: 'radial-gradient(closest-side, rgb(var(--accent) / 0.42), rgba(139,92,246,0.2) 60%, transparent)' }} />

            <img
              src={imgUrl(profile.portrait.stem, 900)} srcSet={`${imgUrl(profile.portrait.stem, 600)} 600w, ${imgUrl(profile.portrait.stem, 900)} 900w`} sizes="(min-width:1024px) 34rem, 88vw"
              width={profile.portrait.width} height={profile.portrait.height} alt={profile.portrait.alt} fetchPriority="high" decoding="async"
              className="relative mx-auto w-full select-none"
              style={{ filter: 'drop-shadow(0 0 40px rgb(var(--accent) / 0.35)) drop-shadow(0 40px 50px rgba(0,0,0,0.65))', WebkitMaskImage: 'linear-gradient(to bottom,#000 80%,transparent 99%)', maskImage: 'linear-gradient(to bottom,#000 80%,transparent 99%)' }}
            />
            {/* floating discipline chips */}
            {chips.map((c) => (
              <motion.div key={c.t} aria-hidden="true" style={reduced || !fine ? undefined : { x: chipX, y: chipY }} className={`absolute hidden sm:block ${c.cls}`}>
                <div className="floaty" style={{ animationDelay: `${c.d * -1.7}s` }}>
                  <span className="glass block rounded-full px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-white/80">{c.t}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* disciplines ticker + scroll cue */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/[0.07] bg-ink/40 backdrop-blur-sm" aria-hidden="true">
        <div className="flex overflow-hidden py-3.5">
          <div className="marquee flex w-max shrink-0">
            {[...categories, ...categories, ...categories, ...categories].map((c, i) => (
              <span key={i} className="label flex items-center gap-10 whitespace-nowrap pr-10">{c.title}<span className="h-1 w-1 rounded-full bg-accent" /></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
