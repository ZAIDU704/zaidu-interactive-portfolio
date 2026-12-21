import { categoryById } from '../data/categories'
import CategoryShell from '../components/CategoryShell'
import { DesignFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'

const cat = categoryById('creative-design')

const formats = [
  { n: 'Social post', r: '4 / 5', w: 'w-20' },
  { n: 'Story / Reel cover', r: '9 / 16', w: 'w-16' },
  { n: 'Thumbnail', r: '16 / 9', w: 'w-32' },
  { n: 'Poster', r: '3 / 4', w: 'w-20' },
  { n: 'Square creative', r: '1 / 1', w: 'w-24' },
]
const flow = [
  ['Brief', 'Understand the message, audience and format.'],
  ['Layout', 'Sketch hierarchy, spacing and typography.'],
  ['Polish', 'Colour, imagery, photo edits and fine detail.'],
  ['Export', 'Right size, right file, ready to post.'],
]

export default function CreativeDesign() {
  return (
    <CategoryShell cat={cat} fx={<DesignFx />} galleryFirst>
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Reveal className="label mb-6">Formats I design for</Reveal>
          <ul className="flex flex-wrap items-end gap-5">
            {formats.map((f, i) => (
              <Reveal as="li" key={f.n} delay={i * 0.07} y={30} className="group">
                <div className={`${f.w} rounded-lg border border-white/15 bg-gradient-to-br from-violet/25 to-electric/10 transition duration-500 ease-cine group-hover:-translate-y-2 group-hover:border-violet-soft group-hover:shadow-[0_20px_40px_-12px_rgb(var(--accent)/0.6)]`} style={{ aspectRatio: f.r }} />
                <p className="label mt-2.5 text-[0.6rem]">{f.n}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <Reveal className="label mb-6">Canva-based workflow</Reveal>
          <ol className="grid gap-3 sm:grid-cols-2">
            {flow.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} y={28} className="surface group p-5 transition duration-500 hover:border-violet-soft/50 hover:bg-panel">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <p className="mt-2 font-display text-lg font-medium text-white">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/55">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </CategoryShell>
  )
}
