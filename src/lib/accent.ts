import { gsap, ScrollTrigger } from './gsap'

/**
 * Cinematic chapter transitions: as each section becomes the centre of the screen,
 * the global accent colour (CSS variable --accent) glides to that chapter's colour.
 * Backdrop glows, line highlights, buttons etc. all follow --accent.
 */
export interface AccentStop { id: string; rgb: string }

const parse = (s: string) => s.split(' ').map(Number) as [number, number, number]

export function initAccent(stops: AccentStop[], reduced: boolean) {
  const state = { r: 47, g: 123, b: 255 }
  const apply = () =>
    document.documentElement.style.setProperty('--accent', `${Math.round(state.r)} ${Math.round(state.g)} ${Math.round(state.b)}`)
  apply()
  const triggers = stops.flatMap(({ id, rgb }) => {
    const el = document.getElementById(id)
    if (!el) return []
    const [r, g, b] = parse(rgb)
    const go = () => {
      if (reduced) { Object.assign(state, { r, g, b }); apply(); return }
      gsap.to(state, { r, g, b, duration: 1.2, ease: 'power2.out', overwrite: true, onUpdate: apply })
    }
    return [ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onEnter: go, onEnterBack: go })]
  })
  return () => triggers.forEach((t) => t.kill())
}
