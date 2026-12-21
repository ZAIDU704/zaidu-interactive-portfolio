import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { categories } from '../data/categories'
import type { Category } from '../data/types'
import { imgSrcSet, imgUrl } from '../lib/assets'
import { useScroll } from '../lib/scroll'
import { useFinePointer, useReducedMotion } from '../hooks/useEnv'
import { Reveal, SplitText } from './Reveal'
import Icon from './Icon'

/** One interactive 3D card: pointer-driven tilt, moving glare, layered depth. */
function TiltCard({ c, span }: { c: Category; span: string }) {
  const { scrollTo } = useScroll()
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLAnchorElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 160, damping: 18 })
  const sy = useSpring(py, { stiffness: 160, damping: 18 })
  const rotY = useTransform(sx, [0, 1], [-9, 9])
  const rotX = useTransform(sy, [0, 1], [8, -8])
  const glare = useMotionTemplate`radial-gradient(420px circle at ${useTransform(sx, [0, 1], ['0%', '100%'])} ${useTransform(sy, [0, 1], ['0%', '100%'])}, rgba(255,255,255,0.16), transparent 55%)`
  const tilt = fine && !reduced

  return (
    <Reveal className={span} y={50} delay={(c.index % 3) * 0.06}>
      <a
        ref={ref} href={`#${c.id}`}
        onClick={(e) => { e.preventDefault(); scrollTo(c.id) }}
        onPointerMove={(e) => {
          if (!tilt || !ref.current) return
          const r = ref.current.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => { px.set(0.5); py.set(0.5) }}
        className="group block [perspective:1100px]"
        aria-label={`${c.title} — view showcase`}
      >
        <motion.div
          style={tilt ? { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' } : undefined}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-graphite transition-[border-color] duration-500 group-hover:border-white/30"
        >
          <img
            src={imgUrl(c.cover.stem, 1280)} srcSet={imgSrcSet(c.cover.stem)} sizes="(min-width:1024px) 33vw, 92vw"
            width={c.cover.width} height={c.cover.height} alt={c.cover.alt} loading="lazy" decoding="async"
            className="aspect-video w-full object-cover transition-transform duration-[1.4s] ease-cine group-hover:scale-[1.05]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
          {tilt && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100" style={{ background: glare }} />}

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5" style={tilt ? { transform: 'translateZ(46px)' } : undefined}>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="label mb-1.5 flex items-center gap-2"><span className="text-accent">{String(c.index).padStart(2, '0')}</span>{c.kicker.split(' · ')[0]}</p>
                <h3 className="font-display text-[1.15rem] font-semibold leading-tight tracking-tight text-white sm:text-[1.3rem]">{c.title}</h3>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </span>
            </div>
          </div>
          {c.video && (
            <span className="glass absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white" style={tilt ? { transform: 'translateZ(30px)' } : undefined}>
              <Icon name="play" className="h-2.5 w-2.5" />Video
            </span>
          )}
        </motion.div>
      </a>
    </Reveal>
  )
}

const spans = [
  'lg:col-span-3', 'lg:col-span-3',
  'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2',
  'lg:col-span-3', 'lg:col-span-3',
]

export default function CategoryCards() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="label-accent mb-5">Selected disciplines</p>
            <SplitText text="Seven disciplines, one creative-technical toolkit." as="h2" className="h-display text-[clamp(2.2rem,5vw,4.6rem)]" />
          </div>
          <Reveal as="p" className="max-w-md text-[1.02rem] leading-relaxed text-white/60 lg:justify-self-end">
            Marketing, design, video, web, security, AI and everyday computer operations. Choose a card to open its full showcase — two of them include real video.
          </Reveal>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {categories.map((c, i) => <TiltCard key={c.id} c={c} span={`${spans[i]}`} />)}
        </div>
      </div>
    </section>
  )
}
