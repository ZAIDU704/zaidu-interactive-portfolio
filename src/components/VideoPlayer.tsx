import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { VideoAsset } from '../data/types'
import { imgUrl, videoUrl } from '../lib/assets'
import Icon from './Icon'

const fmt = (s: number) => {
  if (!isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}
const parseDur = (d: string) => { const [m, s] = d.split(':').map(Number); return (m || 0) * 60 + (s || 0) }

interface Props {
  video: VideoAsset
  /** visual treatment: glass cinema frame, or a studio-monitor frame with timecode */
  variant?: 'cinema' | 'monitor'
  className?: string
}

/**
 * Custom video player.
 *  • never autoplays, never starts with sound on its own
 *  • `preload="none"` — nothing is downloaded until the visitor presses play
 *  • pauses itself when scrolled away, or when another player starts
 *  • play/pause, scrubber, mute, fullscreen; Space/K toggles, M mutes, F fullscreen
 */
export default function VideoPlayer({ video, variant = 'cinema', className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [dur, setDur] = useState(parseDur(video.duration))
  const [failed, setFailed] = useState(false)
  const [waiting, setWaiting] = useState(false)

  const toggle = useCallback(() => {
    const v = vid.current
    if (!v) return
    if (v.paused) {
      window.dispatchEvent(new CustomEvent('portfolio:video-play', { detail: v }))
      v.play().catch(() => setFailed(true))
    } else v.pause()
  }, [])

  // one video at a time
  useEffect(() => {
    const other = (e: Event) => { if ((e as CustomEvent).detail !== vid.current) vid.current?.pause() }
    window.addEventListener('portfolio:video-play', other)
    return () => window.removeEventListener('portfolio:video-play', other)
  }, [])

  // pause when scrolled out of view
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) vid.current?.pause() }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const fullscreen = () => {
    const el = box.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (document.fullscreenElement) { document.exitFullscreen(); return }
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => v?.webkitEnterFullscreen?.())
    else v?.webkitEnterFullscreen?.()
  }

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === 'INPUT') return
    if (e.key === ' ' || e.key.toLowerCase() === 'k') { e.preventDefault(); toggle() }
    else if (e.key.toLowerCase() === 'm') setMuted((m) => !m)
    else if (e.key.toLowerCase() === 'f') fullscreen()
  }

  const pct = dur ? (time / dur) * 100 : 0
  const frame = variant === 'monitor'
    ? 'rounded-xl border-[10px] border-[#0b0e15] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_50px_100px_-30px_rgba(0,0,0,0.9)]'
    : 'rounded-2xl border border-white/15 bg-black shadow-[0_60px_120px_-40px_rgb(var(--accent)/0.45),0_0_0_1px_rgba(255,255,255,0.04)]'

  return (
    <div className={className}>
      <div
        ref={box} role="group" aria-label={`${video.title} — video player`} onKeyDown={onKey} tabIndex={0}
        className={`group/vp relative aspect-video w-full overflow-hidden ${frame}`}
      >
        <video
          ref={vid} className="h-full w-full bg-black object-contain"
          src={videoUrl(video.file)} poster={imgUrl(video.posterStem, 1280)}
          preload="none" playsInline muted={muted} onClick={toggle}
          onPlay={() => { setPlaying(true); setStarted(true) }}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setStarted(false); if (vid.current) vid.current.currentTime = 0 }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
          onWaiting={() => setWaiting(true)} onPlaying={() => setWaiting(false)}
          onError={() => setFailed(true)}
          aria-label={video.posterAlt}
        />

        {variant === 'monitor' && (
          <div aria-hidden="true" className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.16em] text-white/80">
            <span className={`h-2 w-2 rounded-full ${playing ? 'bg-red-500 [animation:pulse-dot_1.2s_infinite]' : 'bg-white/40'}`} />
            {playing ? 'PLAY' : 'PAUSED'} · {fmt(time)} / {fmt(dur)}
          </div>
        )}

        <AnimatePresence>
          {!started && !failed && (
            <motion.button
              type="button" onClick={toggle} aria-label={`Play video: ${video.title}`}
              className="absolute inset-0 grid place-items-center bg-gradient-to-t from-ink/70 via-transparent to-ink/20"
              initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            >
              <span className="relative grid h-[4.6rem] w-[4.6rem] place-items-center rounded-full bg-white text-ink shadow-[0_0_0_10px_rgba(255,255,255,0.15)] transition duration-500 ease-cine group-hover/vp:scale-110 sm:h-24 sm:w-24">
                <Icon name="play" className="ml-1 h-8 w-8" />
              </span>
              <span className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-left">
                <span className="font-display text-lg font-medium text-white sm:text-xl">{video.title}</span>
                <span className="label text-white/80">{video.duration}</span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {waiting && playing && <div aria-hidden="true" className="absolute inset-0 grid place-items-center"><span className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-white" /></div>}
        {failed && <div role="alert" className="absolute inset-0 grid place-items-center bg-ink/85 p-6 text-center text-sm text-white/70">This video could not be loaded. Please try again later.</div>}

        {/* controls */}
        <div className={`absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2.5 pt-8 transition-opacity duration-300 sm:px-4 ${started ? 'opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/vp:opacity-100 group-focus-within/vp:!opacity-100' : 'pointer-events-none opacity-0'}`}>
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10">
            <Icon name={playing ? 'pause' : 'play'} className="h-5 w-5" />
          </button>
          <input
            type="range" className="scrub min-w-0 flex-1" min={0} max={dur || 1} step={0.05} value={time} aria-label="Seek"
            style={{ ['--p' as string]: `${pct}%` }}
            onChange={(e) => { const t = Number(e.target.value); setTime(t); if (vid.current) vid.current.currentTime = t }}
          />
          <span className="hidden font-mono text-[0.68rem] tabular-nums text-white/70 sm:block">{fmt(time)} / {fmt(dur)}</span>
          <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10">
            <Icon name={muted ? 'mute' : 'volume'} className="h-5 w-5" />
          </button>
          <button type="button" onClick={fullscreen} aria-label="Fullscreen" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10">
            <Icon name="fullscreen" className="h-[1.15rem] w-[1.15rem]" />
          </button>
        </div>
      </div>

      {variant === 'cinema' && (
        /* soft floor reflection */
        <div aria-hidden="true" className="mx-auto mt-3 h-10 w-[88%] rounded-[100%] opacity-70 blur-2xl" style={{ background: 'radial-gradient(closest-side, rgb(var(--accent) / 0.5), transparent)' }} />
      )}
    </div>
  )
}
