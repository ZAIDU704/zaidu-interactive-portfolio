import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Category, GalleryImage } from '../data/types'
import { imgSrcSet, imgUrl } from '../lib/assets'
import { Reveal } from './Reveal'
import ImageStage, { type Focus } from './ImageStage'
import Lightbox from './Lightbox'
import Icon from './Icon'

/** Large frame: hover reveal, expand-to-lightbox, and "detail view" chips that glide the camera to a region. */
function Featured({ img, onOpen, accentGlow = true }: { img: GalleryImage; onOpen: () => void; accentGlow?: boolean }) {
  const [focus, setFocus] = useState<Focus | null>(null)
  const active = (r: { cx: number; cy: number }) => !!focus && focus.cx === r.cx && focus.cy === r.cy
  return (
    <figure className="group/f">
      <Reveal mask className="relative">
        {accentGlow && <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2rem] opacity-60 blur-3xl" style={{ background: 'radial-gradient(closest-side, rgb(var(--accent) / 0.25), transparent)' }} />}
        <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-black">
          <ImageStage img={img} focus={focus} sizes="(min-width:1024px) 62vw, 94vw" hiRes />
          <button
            type="button" onClick={onOpen} aria-label={`Expand image: ${img.caption}`}
            className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-4 text-left opacity-0 transition duration-500 focus-visible:opacity-100 group-hover/f:opacity-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:from-black/50"
          >
            <span><span className="label-accent block">{img.tag}</span><span className="font-display text-base text-white">{img.caption}</span></span>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink"><Icon name="expand" className="h-4 w-4" /></span>
          </button>
        </div>
      </Reveal>
      {img.regions && (
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Detail views of this image">
          <span className="label mr-1">Detail views</span>
          {img.regions.map((r) => (
            <button key={r.label} type="button" aria-pressed={active(r)} onClick={() => setFocus(active(r) ? null : { cx: r.cx, cy: r.cy, zoom: r.zoom })}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] transition ${active(r) ? 'border-accent bg-accent/20 text-white' : 'border-white/12 text-white/65 hover:border-white/40 hover:text-white'}`}>{r.label}</button>
          ))}
          {focus && <button type="button" onClick={() => setFocus(null)} className="rounded-full px-2 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/50 hover:text-white">Reset</button>}
        </div>
      )}
      {img.note && <figcaption className="mt-3 max-w-2xl text-xs leading-relaxed text-white/45">{img.note}</figcaption>}
    </figure>
  )
}

function Tile({ img, onOpen, delay }: { img: GalleryImage; onOpen: () => void; delay: number }) {
  return (
    <Reveal mask delay={delay}>
      <button type="button" onClick={onOpen} aria-label={`Open image: ${img.caption}`} className="group/t relative block w-full overflow-hidden rounded-xl border border-white/10 bg-black text-left">
        <img src={imgUrl(img.stem, 640)} srcSet={imgSrcSet(img.stem)} sizes="(min-width:1024px) 30vw, 92vw" width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async"
          className="block w-full transition duration-[1.2s] ease-cine group-hover/t:scale-[1.06]" />
        <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition duration-500 group-hover/t:opacity-100 group-focus-visible/t:opacity-100 [@media(hover:none)]:opacity-100">
          <span className="font-display text-sm text-white">{img.caption}</span>
        </span>
      </button>
    </Reveal>
  )
}

/** Clean, replaceable empty state for where more photos will go. */
function Slot({ n }: { n: number }) {
  return (
    <Reveal>
      <div className="grid aspect-video place-items-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center">
        <div>
          <span className="mx-auto mb-2 grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/50"><Icon name="plus" className="h-4 w-4" /></span>
          <p className="label">Gallery slot {n}</p>
          <p className="mt-1 text-xs text-white/35">Add a photo in <code className="font-mono text-white/50">src/data/categories.ts</code></p>
        </div>
      </div>
    </Reveal>
  )
}

export default function Gallery({ category }: { category: Category }) {
  const [open, setOpen] = useState<number | null>(null)
  const [first, ...rest] = category.gallery
  return (
    <div className="grid gap-6 lg:grid-cols-[1.9fr_1fr] lg:gap-8">
      <Featured img={first} onOpen={() => setOpen(0)} />
      <div className="flex flex-col gap-4 lg:gap-5">
        {rest.map((img, i) => <Tile key={img.id} img={img} delay={i * 0.06} onOpen={() => setOpen(i + 1)} />)}
        {Array.from({ length: category.placeholderSlots }).map((_, i) => <Slot key={i} n={rest.length + i + 1} />)}
      </div>
      <AnimatePresence>
        {open !== null && <Lightbox key="lb" images={category.gallery} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  )
}
