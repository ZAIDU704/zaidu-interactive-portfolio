import { useEffect, useState } from 'react'

/** Subscribe to a CSS media query. */
export function useMedia(query: string, initial = false) {
  const [match, setMatch] = useState(() => (typeof window === 'undefined' ? initial : window.matchMedia(query).matches))
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')

let webglOk: boolean | null = null
function hasWebGL() {
  if (webglOk !== null) return webglOk
  try {
    const c = document.createElement('canvas')
    webglOk = !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { webglOk = false }
  return webglOk
}

/**
 * Should heavy WebGL scenes be mounted at all?
 * No for: reduced motion, "save data", very low core counts, no WebGL, or narrow screens.
 * Those visitors get lightweight CSS / SVG versions instead.
 */
export function use3DCapable(minWidth = 768) {
  const reduced = useReducedMotion()
  const wide = useMedia(`(min-width: ${minWidth}px)`)
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    const saveData = !!nav.connection?.saveData
    const cores = nav.hardwareConcurrency ?? 4
    const mem = nav.deviceMemory ?? 4
    setOk(!reduced && !saveData && cores >= 4 && mem >= 2 && hasWebGL())
  }, [reduced])
  return ok && wide
}

/** Fires `true` while the element is (nearly) on screen — used to pause offscreen work. */
export function useInView<T extends Element>(ref: React.RefObject<T>, margin = '100px') {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return inView
}
