
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Category, GalleryImage } from '../data/types'
import type { ExperienceCard } from '../data/experiences'
import { experiences } from '../data/experiences'
import { imgSrcSet, imgUrl } from '../lib/assets'
import { Reveal } from './Reveal'
import ImageStage, { type Focus } from './ImageStage'
import Lightbox from './Lightbox'
import Icon from './Icon'

function Featured({
  img,
  onOpen,
  accentGlow = true,
}: {
  img: GalleryImage
  onOpen: () => void
  accentGlow?: boolean
}) {
  const [focus, setFocus] = useState<Focus | null>(null)
  const active = (r: { cx: number; cy: number }) =>
    !!focus && focus.cx === r.cx && focus.cy === r.cy

  return (
    <figure className="group/f">
      <Reveal mask className="relative">
        {accentGlow && (
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[2rem] opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(closest-side, rgb(var(--accent) / 0.25), transparent)',
            }}
          />
        )}

        <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-black">
          <ImageStage
            img={img}
            focus={focus}
            sizes="(min-width:1024px) 62vw, 94vw"
            hiRes
          />

          <button
            type="button"
            onClick={onOpen}
            aria-label={`Expand image: ${img.caption}`}
            className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-4 text-left opacity-0 transition duration-500 focus-visible:opacity-100 group-hover/f:opacity-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:from-black/50"
          >
            <span>
              <span className="label-accent block">{img.tag}</span>
              <span className="font-display text-base text-white">
                {img.caption}
              </span>
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink">
              <Icon name="expand" className="h-4 w-4" />
            </span>
          </button>
        </div>
      </Reveal>

      {img.regions && (
        <div
          className="mt-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Detail views of this image"
        >
          <span className="label mr-1">Detail views</span>
          {img.regions.map((r) => (
            <button
              key={r.label}
              type="button"
              aria-pressed={active(r)}
              onClick={() =>
                setFocus(
                  active(r)
                    ? null
                    : { cx: r.cx, cy: r.cy, zoom: r.zoom },
                )
              }
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] transition ${
                active(r)
                  ? 'border-accent bg-accent/20 text-white'
                  : 'border-white/12 text-white/65 hover:border-white/40 hover:text-white'
              }`}
            >
              {r.label}
            </button>
          ))}
          {focus && (
            <button
              type="button"
              onClick={() => setFocus(null)}
              className="rounded-full px-2 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/50 hover:text-white"
            >
              Reset
            </button>
          )}
        </div>
      )}

      {img.note && (
        <figcaption className="mt-3 max-w-2xl text-xs leading-relaxed text-white/45">
          {img.note}
        </figcaption>
      )}
    </figure>
  )
}

function Tile({
  img,
  onOpen,
  delay,
}: {
  img: GalleryImage
  onOpen: () => void
  delay: number
}) {
  return (
    <Reveal mask delay={delay}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open image: ${img.caption}`}
        className="group/t relative block w-full overflow-hidden rounded-xl border border-white/10 bg-black text-left"
      >
        <img
          src={imgUrl(img.stem, 640)}
          srcSet={imgSrcSet(img.stem)}
          sizes="(min-width:1024px) 30vw, 92vw"
          width={img.width}
          height={img.height}
          alt={img.alt}
          loading="lazy"
          decoding="async"
          className="block w-full transition duration-[1.2s] ease-cine group-hover/t:scale-[1.06]"
        />
        <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition duration-500 group-hover/t:opacity-100 group-focus-visible/t:opacity-100 [@media(hover:none)]:opacity-100">
          <span className="font-display text-sm text-white">
            {img.caption}
          </span>
        </span>
      </button>
    </Reveal>
  )
}

function ExperienceTile({
  card,
  delay,
}: {
  card: ExperienceCard
  delay: number
}) {
  return (
    <Reveal mask delay={delay}>
      <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] p-4 transition duration-500 hover:border-white/25 hover:bg-white/[0.06] sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/10 opacity-40 blur-3xl transition group-hover:opacity-80"
        />

        <div className="relative">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-widest text-accent">
              EXPERIENCE / {card.number}
            </span>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.58rem] uppercase tracking-wider text-white/50">
              {card.type}
            </span>
          </div>

          <h3 className="font-display text-xl font-semibold leading-snug text-white">
            {card.title}
          </h3>

          <p className="mt-1 text-xs font-medium uppercase tracking-[0.13em] text-accent">
            {card.role}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {card.description}
          </p>

          <div className="mt-4">
            <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/40">
              Tools & technologies
            </p>
            <div className="flex flex-wrap gap-1.5">
              {card.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[0.65rem] text-white/65"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-3">
            <p className="text-xs leading-relaxed text-white/55">
              <span className="font-semibold text-accent">HIGHLIGHT — </span>
              {card.highlight}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Gallery({
  category,
}: {
  category: Category
}) {
  const [open, setOpen] = useState<number | null>(null)

  const [first, ...rest] = category.gallery

  const cards = experiences.filter(
    (card) => card.category === category.id,
  )

  return (
    <div className="grid gap-6 lg:grid-cols-[1.9fr_1fr] lg:gap-8">
      <Featured
        img={first}
        onOpen={() => setOpen(0)}
      />

      <div className="flex flex-col gap-4 lg:gap-5">
        {rest.map((img, i) => (
          <Tile
            key={img.id}
            img={img}
            delay={i * 0.06}
            onOpen={() => setOpen(i + 1)}
          />
        ))}

        {cards.map((card, i) => (
          <ExperienceTile
            key={card.id}
            card={card}
            delay={(rest.length + i) * 0.06}
          />
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            key="lb"
            images={category.gallery}
            index={open}
            onIndex={setOpen}
            onClose={() => setOpen(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

	

