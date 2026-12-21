import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { categories } from '../data/categories'
import { profile } from '../data/profile'
import { useScroll, useScrollLock } from '../lib/scroll'
import Icon from './Icon'

interface Item { id: string; label: string; short: string }
export const navItems: Item[] = [
  { id: 'top', label: 'Home', short: 'Home' },
  ...categories.map((c) => ({ id: c.id, label: c.navLabel, short: c.navShort })),
  { id: 'about', label: 'About', short: 'About' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
]

function useActiveSection() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export default function Nav() {
  const { scrollTo } = useScroll()
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useScrollLock(open)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('keydown', key) }
  }, [])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    window.setTimeout(() => scrollTo(id), open ? 350 : 0)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-[90] transition-[background,border-color] duration-500 ${solid || open ? 'border-b border-white/[0.07] bg-ink/70 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <nav className="gutter flex h-16 items-center justify-between lg:h-[4.5rem]" aria-label="Main">
        <a href="#top" onClick={go('top')} className="group flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-electric/30 to-violet/30 font-display text-[0.95rem] font-bold text-white transition group-hover:border-accent">B</span>
          <span className="hidden font-display text-[0.95rem] font-semibold tracking-tight text-white sm:block">{profile.name}</span>
        </a>

        <LayoutGroup id="nav">
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`} onClick={go(n.id)} aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block rounded-full px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] transition-colors 2xl:px-3.5 ${active === n.id ? 'text-white' : 'text-white/50 hover:text-white'}`}
                >
                  {active === n.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
                  )}
                  <span className="hidden 2xl:inline">{n.label}</span>
                  <span className="2xl:hidden">{n.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </LayoutGroup>

        <button
          type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}
          className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white xl:hidden"
        >
          <motion.span className="absolute h-px w-5 bg-white" animate={{ y: open ? 0 : -4, rotate: open ? 45 : 0 }} />
          <motion.span className="absolute h-px w-5 bg-white" animate={{ y: open ? 0 : 4, rotate: open ? -45 : 0 }} />
        </button>
      </nav>

      {createPortal(<AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav" key="m"
            className="fixed inset-x-0 bottom-0 top-16 z-[89] overflow-y-auto bg-ink/[0.97] backdrop-blur-2xl xl:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="gutter py-6">
              {navItems.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.045, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <a href={`#${n.id}`} onClick={go(n.id)} className="flex items-baseline justify-between border-b border-white/[0.07] py-3.5">
                    <span className={`font-display text-[1.7rem] font-semibold tracking-tight ${active === n.id ? 'text-accent' : 'text-white'}`}>{n.label}</span>
                    <span className="label tabular-nums">{String(i).padStart(2, '0')}</span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-7">
                <a href={`mailto:${profile.email}`} className="btn btn-solid w-full"><Icon name="mail" className="h-5 w-5" />Email me</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </header>
  )
}
