import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useReducedMotion } from './useEnv'

/** Scroll-scrubbed parallax: any child with data-speed="0.4" drifts vertically relative to scroll. */
export function useParallax(root: RefObject<HTMLElement>) {
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduced) return
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-speed]').forEach((n) => {
        const s = Number(n.dataset.speed) || 0.3
        gsap.fromTo(n, { yPercent: s * 60 }, { yPercent: s * -60, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      })
    }, el)
    return () => ctx.revert()
  }, [root, reduced])
  // keep ScrollTrigger measurements fresh after images load
  useLayoutEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 600); return () => clearTimeout(t) }, [])
}
