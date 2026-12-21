import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { useReducedMotion } from '../hooks/useEnv'

interface ScrollApi {
  scrollTo: (id: string) => void
  lock: () => void
  unlock: () => void
}
const Ctx = createContext<ScrollApi | null>(null)

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays perfectly in sync.
 * Disabled for visitors who prefer reduced motion (native scrolling is used instead).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenis = useRef<Lenis | null>(null)
  const locks = useRef(0)

  useEffect(() => {
    if (reduced) return
    const l = new Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      l.destroy()
      lenis.current = null
    }
  }, [reduced])

  const scrollTo = useCallback((id: string) => {
    const el = id === 'top' ? null : document.getElementById(id)
    if (id !== 'top' && !el) return
    const offset = id === 'top' ? 0 : -64
    if (lenis.current) lenis.current.scrollTo(el ?? 0, { offset, duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) })
    else window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY + offset : 0, behavior: reduced ? 'auto' : 'smooth' })
    history.replaceState(null, '', id === 'top' ? location.pathname + location.search : `#${id}`)
  }, [reduced])

  const lock = useCallback(() => {
    locks.current++
    lenis.current?.stop()
    document.documentElement.style.overflow = 'hidden'
  }, [])
  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1)
    if (!locks.current) {
      lenis.current?.start()
      document.documentElement.style.overflow = ''
    }
  }, [])

  const api = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock])
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useScroll() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useScroll must be used inside <SmoothScroll>')
  return c
}

/** Locks page scrolling while an overlay is open. */
export function useScrollLock(active: boolean) {
  const { lock, unlock } = useScroll()
  useEffect(() => {
    if (!active) return
    lock()
    return unlock
  }, [active, lock, unlock])
}
