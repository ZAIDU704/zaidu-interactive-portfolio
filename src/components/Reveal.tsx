import { useLayoutEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useEnv'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: ElementType
  delay?: number
  y?: number
  /** Reveal with an upward clip-path "curtain" instead of a fade (good for images). */
  mask?: boolean
  start?: string
}

/** Scroll-triggered fade/slide (or mask) reveal. Plays once. */
export function Reveal({ children, className, as: Tag = 'div', delay = 0, y = 40, mask = false, start = 'top 88%' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const from = mask ? { clipPath: 'inset(100% 0% 0% 0%)', autoAlpha: 1 } : { autoAlpha: 0, y }
    const to = mask
      ? { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.out', delay }
      : { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', delay }
    gsap.set(el, from)
    const st = ScrollTrigger.create({
      trigger: el, start, once: true,
      onEnter: () => { gsap.to(el, mask ? { ...to, clearProps: 'clipPath' } : to) },
    })
    return () => { st.kill(); gsap.set(el, { clearProps: 'all' }) }
  }, [reduced, delay, y, mask, start])
  return <Tag ref={ref} className={className}>{children}</Tag>
}

interface SplitProps {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** animate on load (after `ready`) instead of on scroll */
  immediate?: boolean
  ready?: boolean
  /** classes applied to every word (e.g. a gradient fill) */
  wordClass?: string
}

/** Word-by-word masked text reveal for headings. */
export function SplitText({ text, as: Tag = 'h2', className, delay = 0, immediate = false, ready = true, wordClass = '' }: SplitProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const words = text.split(' ')
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const inner = el.querySelectorAll<HTMLElement>('[data-w]')
    gsap.set(inner, { yPercent: 115, rotate: 4 })
    const play = () => gsap.to(inner, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, delay })
    if (immediate) {
      if (ready) play()
      return () => { gsap.set(inner, { clearProps: 'all' }) }
    }
    const st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play })
    return () => { st.kill(); gsap.set(inner, { clearProps: 'all' }) }
  }, [reduced, delay, immediate, ready, text])
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
          <span data-w className={`inline-block will-change-transform ${wordClass}`}>{w}{i < words.length - 1 ? '\u00A0' : ''}</span>
        </span>
      ))}
    </Tag>
  )
}
