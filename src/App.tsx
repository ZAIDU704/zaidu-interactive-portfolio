import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { categories } from './data/categories'
import { SmoothScroll } from './lib/scroll'
import { initAccent } from './lib/accent'
import { useReducedMotion } from './hooks/useEnv'
import Backdrop from './components/Backdrop'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import CategoryCards from './components/CategoryCards'
import DigitalMarketing from './sections/DigitalMarketing'
import CreativeDesign from './sections/CreativeDesign'
import VideoEditing from './sections/VideoEditing'
import WebTech from './sections/WebTech'
import Cybersecurity from './sections/Cybersecurity'
import AIAutomation from './sections/AIAutomation'
import ComputerOps from './sections/ComputerOps'
import About from './sections/About'
import Contact from './sections/Contact'
import { gsap, ScrollTrigger } from './lib/gsap'

const seen = () => { try { return sessionStorage.getItem('intro-seen') === '1' } catch { return false } }

export default function App() {
  const reduced = useReducedMotion()
  const [loading, setLoading] = useState(() => !seen() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const done = useCallback(() => { try { sessionStorage.setItem('intro-seen', '1') } catch { /* ignore */ } setLoading(false) }, [])

  useEffect(() => {
    const stops = [
      { id: 'top', rgb: '47 123 255' },
      { id: 'work', rgb: '47 123 255' },
      ...categories.map((c) => ({ id: c.id, rgb: c.accent })),
      { id: 'about', rgb: '47 123 255' },
      { id: 'contact', rgb: '34 211 238' },
    ]
    const off = initAccent(stops, reduced)
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 800)
    // honour #hash on first load
    const hash = location.hash.slice(1)
    if (hash) window.setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 900)
    return () => { off(); clearTimeout(t); gsap.killTweensOf(document.documentElement) }
  }, [reduced])

  return (
    <SmoothScroll>
      <Backdrop />
      <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Nav />
      <main>
        <Hero ready={!loading} />
        <CategoryCards />
        <DigitalMarketing />
        <CreativeDesign />
        <VideoEditing />
        <WebTech />
        <Cybersecurity />
        <AIAutomation />
        <ComputerOps />
        <About />
        <Contact />
      </main>
    </SmoothScroll>
  )
}
