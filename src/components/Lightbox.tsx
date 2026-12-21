import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import type { GalleryImage } from '../data/types'
import { useScrollLock } from '../lib/scroll'
import ImageStage, { type Focus } from './ImageStage'
import Icon from './Icon'

/**
 * Full-screen viewer.
 * Keys: Esc close · ←/→ previous/next · Z or click toggles zoom · swipe on touch.
 * While zoomed with a mouse, moving the pointer pans the image (loupe style).
 */
export default function Lightbox({ images, index, onClose, onIndex }: {
  images: GalleryImage[]; index: number; onClose: () => void; onIndex: (i: number) => void
}) {
  useScrollLock(true)
  const img = images[index]
  const [focus, setFocus] = useState<Focus | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const multi = images.length > 1

  const go = useCallback((d: number) => { setFocus(null); onIndex((index + d + images.length) % images.length) }, [index, images.length, onIndex])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    return () => prev?.focus?.()
  }, [])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && multi) go(1)
      else if (e.key === 'ArrowLeft' && multi) go(-1)
      else if (e.key.toLowerCase() === 'z') setFocus((f) => (f ? null : { cx: 0.5, cy: 0.5, zoom: 2.2 }))
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const f = Array.from(document.querySelectorAll<HTMLElement>('[data-lb] button, [data-lb] a')).filter((n) => !n.hasAttribute('disabled'))
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [go, multi, onClose])

  const point = (e: React.MouseEvent<HTMLDivElement> | React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return { cx: (e.clientX - r.left) / r.width, cy: (e.clientY - r.top) / r.height }
  }

  return createPortal(
    <motion.div
      data-lb role="dialog" aria-modal="true" aria-label={`Image viewer: ${img.caption}`}
      className="fixed inset-0 z-[150] flex flex-col bg-black/92 backdrop-blur-xl"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-7" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="label-accent truncate">{img.tag}{multi && <span className="ml-3 text-white/50">{index + 1} / {images.length}</span>}</p>
          <p className="truncate font-display text-base text-white sm:text-lg">{img.caption}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => setFocus((f) => (f ? null : { cx: 0.5, cy: 0.5, zoom: 2.2 }))} aria-pressed={!!focus} aria-label="Toggle zoom" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:bg-white/10"><Icon name="zoom" /></button>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close viewer" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:bg-white/10"><Icon name="close" /></button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16" onClick={(e) => e.stopPropagation()}>
        {multi && <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur hover:bg-white/15 sm:left-5"><Icon name="left" /></button>}
        <motion.div
          key={img.id} className="flex max-h-full w-full justify-center"
          initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          drag={multi && !focus ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
          onDragEnd={(_, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1) }}
        >
          <div className="w-full" style={{ maxWidth: `min(100%, calc((100svh - 14rem) * ${img.width / img.height}))` }}>
            <ImageStage
              img={img} focus={focus} hiRes priority
              className="rounded-lg border border-white/10 bg-black"
              cursor={focus ? 'zoom-out' : 'zoom-in'}
              onClick={(e) => setFocus(focus ? null : { ...point(e), zoom: 2.4 })}
              onPointerMove={(e) => { if (focus && e.pointerType === 'mouse') setFocus((f) => (f ? { ...f, ...point(e) } : f)) }}
            />
          </div>
        </motion.div>
        {multi && <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur hover:bg-white/15 sm:right-5"><Icon name="right" /></button>}
      </div>

      <div className="space-y-3 px-4 pb-5 pt-3 sm:px-7" onClick={(e) => e.stopPropagation()}>
        {img.regions && (
          <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Detail views">
            {img.regions.map((r) => {
              const on = !!focus && Math.abs(focus.cx - r.cx) < 0.001 && Math.abs(focus.cy - r.cy) < 0.001
              return (
                <button key={r.label} type="button" aria-pressed={on} onClick={() => setFocus(on ? null : { cx: r.cx, cy: r.cy, zoom: r.zoom })}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition ${on ? 'border-accent bg-accent/20 text-white' : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'}`}>{r.label}</button>
              )
            })}
            {focus && <button type="button" onClick={() => setFocus(null)} className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-white/70 hover:text-white">Reset</button>}
          </div>
        )}
        {img.note && <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-white/45">{img.note}</p>}
      </div>
    </motion.div>,
    document.body,
  )
}
