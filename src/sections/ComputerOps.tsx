import { categoryById } from '../data/categories'
import CategoryShell from '../components/CategoryShell'
import { BrowserWindow } from '../components/Windows'
import { ComputerFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'

const cat = categoryById('computer-ops')

function Sheet() {
  return (
    <BrowserWindow title="records-sheet — data entry (illustration)">
      <div className="p-3" aria-hidden="true">
        <div className="grid grid-cols-[2rem_repeat(4,1fr)] gap-px overflow-hidden rounded-md bg-white/10 text-[0.6rem] text-white/40">
          <span className="bg-ink p-1.5" />
          {['A', 'B', 'C', 'D'].map((c) => <span key={c} className="bg-ink p-1.5 text-center font-mono">{c}</span>)}
          {Array.from({ length: 7 }).flatMap((_, r) => [
            <span key={`n${r}`} className="bg-ink p-1.5 text-center font-mono">{r + 1}</span>,
            ...Array.from({ length: 4 }).map((__, c) => (
              <span key={`${r}-${c}`} className="bg-ink p-1.5"><i className="block h-2 rounded-sm" style={{ width: `${40 + ((r * 31 + c * 17) % 50)}%`, animation: `cell-glow 6s ${(r * 4 + c) * 0.22}s infinite`, background: 'rgba(255,255,255,0.06)' }} /></span>
            )),
          ])}
        </div>
      </div>
    </BrowserWindow>
  )
}

const tiles = [
  ['Data entry', 'Accurate records, clean formatting.'],
  ['Documents', 'Letters, reports and tidy file management.'],
  ['Instruction', 'Explaining computer basics step by step.'],
  ['Support', 'Troubleshooting software and hardware issues.'],
]

export default function ComputerOps() {
  return (
    <CategoryShell cat={cat} fx={<ComputerFx />}>
      <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <Reveal><Sheet /></Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {tiles.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} y={26} className="surface group p-5 transition duration-500 hover:-translate-y-1 hover:border-accent/50">
              <span className="mb-3 block h-1 w-8 rounded bg-accent transition-all duration-500 group-hover:w-14" />
              <p className="font-display text-lg font-medium text-white">{t}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
      <p className="-mt-8 max-w-2xl text-sm leading-relaxed text-white/45 lg:-mt-12">Workstation illustration: the sheet and tiles are concept visuals of day-to-day work, not real documents or data.</p>
    </CategoryShell>
  )
}
