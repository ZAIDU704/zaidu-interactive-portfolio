import { useState } from 'react'
import { profile } from '../data/profile'
import { Reveal, SplitText } from '../components/Reveal'
import Icon from '../components/Icon'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 2200) }
    catch { window.prompt('Copy my email address:', profile.email) }
  }
  const socials = profile.socials.filter((s) => s.url.trim())
  return (
    <section id="contact" className="chapter pb-16" aria-labelledby="contact-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[60vw] max-h-[700px] w-[60vw] max-w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]" style={{ background: 'radial-gradient(closest-side, rgb(var(--accent)/0.3), transparent)' }} />
      </div>
      <div className="wrap text-center">
        <p className="label-accent mb-6">Contact · Hire me</p>
        <SplitText as="h2" text="Let's Create Something Meaningful." className="h-display mx-auto max-w-5xl text-[clamp(2.6rem,7.4vw,7rem)]" />
        <span id="contact-title" className="sr-only">Contact Bilal Ahmad Dar</span>
        <Reveal as="p" className="mx-auto mt-7 max-w-xl text-[1.06rem] leading-relaxed text-white/60" delay={0.1}>
          Open to opportunities and projects in digital marketing, creative design, video, web basics and IT support. The quickest way to reach me is email.
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" delay={0.2}>
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}`} className="btn btn-solid w-full sm:w-auto"><Icon name="mail" className="h-5 w-5" />{profile.email}</a>
          <button type="button" onClick={copy} className="btn btn-line w-full sm:w-auto" aria-live="polite">
            <Icon name={copied ? 'check' : 'copy'} className="h-4 w-4" />{copied ? 'Copied' : 'Copy email'}
          </button>
        </Reveal>

        <Reveal className="mx-auto mt-14 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-left sm:grid-cols-3" delay={0.25}>
          {[['Name', profile.name], ['Role', profile.headline], ['Based in', profile.location]].map(([k, v]) => (
            <div key={k} className="bg-ink/90 p-5"><p className="label">{k}</p><p className="mt-1.5 font-display text-[1.02rem] leading-snug text-white">{v}</p></div>
          ))}
        </Reveal>

        {socials.length > 0 && (
          <Reveal as="ul" className="mt-8 flex flex-wrap items-center justify-center gap-3" delay={0.3}>
            {socials.map((s) => (
              <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" className="chip">{s.label}<Icon name="arrowUpRight" className="h-3.5 w-3.5" /></a></li>
            ))}
          </Reveal>
        )}
      </div>
      <footer className="wrap mt-28 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-8 text-center sm:flex-row sm:text-left">
        <p className="label">© {new Date().getFullYear()} {profile.name}</p>
        <p className="label">{profile.headline}</p>
      </footer>
    </section>
  )
}
