import { useRef, type ReactNode } from 'react'
import type { Category, Level } from '../data/types'
import { levelInfo } from '../data/types'
import { categories } from '../data/categories'
import { useParallax } from '../hooks/useParallax'
import { Reveal, SplitText } from './Reveal'
import Gallery from './Gallery'

const dot: Record<Level, string> = {
  practical: 'bg-cyan',
  demonstrated: 'bg-electric',
  foundational: 'border border-violet-soft bg-transparent',
}

export function LevelDot({ level }: { level: Level }) {
  return <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dot[level]}`} />
}

export function SkillChips({ cat }: { cat: Category }) {
  const used = (['practical', 'demonstrated', 'foundational'] as Level[]).filter((l) => cat.skills.some((s) => s.level === l))
  return (
    <div>
      <ul className="flex flex-wrap gap-2.5" aria-label={`${cat.title} skills`}>
        {cat.skills.map((s, i) => (
          <Reveal as="li" key={s.name} delay={i * 0.045} y={18}>
            <span className="chip" title={`${levelInfo[s.level].label} — ${levelInfo[s.level].hint}`}><LevelDot level={s.level} />{s.name}</span>
          </Reveal>
        ))}
      </ul>
      <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/40">
        {used.map((l) => <span key={l} className="flex items-center gap-2"><LevelDot level={l} />{levelInfo[l].label}</span>)}
      </p>
    </div>
  )
}

/** Numbered ordered steps used for concept flows (funnel, creative workflow, edit pipeline, AI process…). */
export function Steps({ steps, caption }: { steps: { t: string; d: string }[]; caption: string }) {
  return (
    <div>
      <p className="label mb-5">{caption}</p>
      <ol className="relative space-y-3 border-l border-white/10 pl-6">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.t} delay={i * 0.08} y={24} className="group relative">
            <span className="absolute -left-[1.95rem] top-1.5 grid h-3 w-3 place-items-center rounded-full border border-accent bg-ink transition group-hover:bg-accent" />
            <p className="font-display text-lg font-medium text-white"><span className="mr-3 font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>{s.t}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-white/55">{s.d}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

/**
 * Shared chapter frame: number, kicker, big title, summary, honest label, skills,
 * then this chapter's own media (children) and the image gallery.
 * Each chapter passes its own atmosphere via `fx`.
 */
export default function CategoryShell({ cat, fx, children, galleryFirst = false }: { cat: Category; fx: ReactNode; children?: ReactNode; galleryFirst?: boolean }) {
  const root = useRef<HTMLElement>(null)
  useParallax(root)
  const total = categories.length
  return (
    <section id={cat.id} ref={root} className="chapter" aria-labelledby={`${cat.id}-title`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">{fx}</div>
      <div className="wrap">
        <div className="mb-14 grid gap-10 lg:mb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="font-display text-[3.4rem] font-semibold leading-none tracking-tighter text-white/90">{String(cat.index).padStart(2, '0')}</span>
              <span className="h-px w-12 bg-accent" />
              <span className="label">{String(cat.index).padStart(2, '0')} / {String(total).padStart(2, '0')} · {cat.kicker}</span>
            </Reveal>
            <SplitText as="h2" text={cat.title} className="h-display text-[clamp(2.3rem,5.4vw,5rem)]" />
            <Reveal as="p" className="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-white/65" delay={0.15}>{cat.summary}</Reveal>
            <Reveal className="mt-6" delay={0.25}><span className="tag"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{cat.label}</span></Reveal>
            <span id={`${cat.id}-title`} className="sr-only">{cat.title}</span>
          </div>
          <div className="lg:pt-[5.2rem]"><SkillChips cat={cat} /></div>
        </div>
        <div className="space-y-16 lg:space-y-24">
          {galleryFirst ? <><Gallery category={cat} />{children}</> : <>{children}<Gallery category={cat} /></>}
        </div>
      </div>
    </section>
  )
}
