/* One distinct background atmosphere per chapter. All purely decorative (aria-hidden by the shell). */

export function DMFx() {
  return (
    <>
      <div className="grid-lines absolute inset-0 opacity-70" />
      <svg viewBox="0 0 1200 420" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[55%] w-full opacity-60">
        <defs><linearGradient id="dmg" x1="0" x2="1"><stop offset="0" stopColor="rgb(34 211 238)" stopOpacity="0" /><stop offset="0.6" stopColor="rgb(34 211 238)" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>
        <path d="M0 380 C150 360 230 300 330 310 S520 250 620 220 S820 170 920 110 S1100 60 1200 30" fill="none" stroke="url(#dmg)" strokeWidth="2.2" />
        <path d="M0 400 C180 380 260 340 380 330 S560 300 680 270 S900 220 1010 180 S1130 120 1200 100" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" className="dash-flow" />
      </svg>
      <div className="floaty absolute right-[6%] top-[14%] hidden rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-cyan-soft lg:block">Search</div>
      <div className="floaty absolute bottom-[34%] left-[3%] hidden rounded-full border border-electric/40 bg-electric/10 px-4 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/80 lg:block" style={{ animationDelay: '-3s' }}>Paid social</div>
    </>
  )
}

export function DesignFx() {
  return (
    <>
      <div className="dots absolute inset-0 opacity-60" />
      <span className="outline-text absolute -right-6 top-24 hidden select-none font-display text-[18vw] font-bold leading-none tracking-tighter lg:block" data-speed="0.25">DESIGN</span>
      <div data-speed="0.6" className="absolute left-[5%] top-[22%] hidden h-24 w-24 rotate-12 rounded-3xl bg-gradient-to-br from-violet/60 to-electric/40 opacity-70 blur-[1px] lg:block" />
      <div data-speed="-0.4" className="absolute right-[10%] top-[48%] hidden h-16 w-16 rounded-full border-2 border-violet-soft/60 lg:block" />
      <div data-speed="0.35" className="absolute bottom-[10%] left-[44%] hidden h-0 w-0 border-x-[26px] border-b-[44px] border-x-transparent border-b-cyan/40 lg:block" />
      <div data-speed="-0.7" className="absolute bottom-[26%] right-[4%] hidden h-20 w-20 rotate-45 border border-white/20 lg:block" />
    </>
  )
}

const CLIPS: [number, number, string][][] = [
  [[18, 4, '#2f7bff'], [10, 26, '#6366f1'], [26, 40, '#2f7bff'], [14, 72, '#8b5cf6']],
  [[30, 0, '#22d3ee'], [16, 36, '#22d3ee'], [22, 58, '#6366f1'], [12, 84, '#22d3ee']],
  [[44, 6, '#8b5cf6'], [34, 56, '#8b5cf6']],
]
export function VideoFx() {
  return (
    <>
      <div className="sprockets absolute inset-x-0 top-6" />
      <div className="sprockets absolute inset-x-0 bottom-6" />
      <div className="absolute inset-x-0 top-[18%] space-y-5 opacity-[0.22]">
        {CLIPS.map((row, r) => (
          <div key={r} className="relative h-9 overflow-hidden">
            <div className="absolute inset-0 flex w-[200%]" style={{ animation: `track-slide ${70 + r * 25}s linear infinite` }}>
              {[0, 1].map((k) => (
                <div key={k} className="relative h-full w-1/2">
                  {row.map(([w, left, c], i) => <span key={i} className="absolute top-0 h-full rounded-md" style={{ width: `${w}%`, left: `${left}%`, background: c }} />)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function WebFx() {
  const glyphs = ['</>', '{ }', '#', '<div>', '()', '=>', '[ ]', 'git']
  return (
    <>
      <div className="grid-lines absolute inset-0 opacity-50" />
      {glyphs.map((g, i) => (
        <span key={g} className="floaty absolute hidden font-mono text-sm text-sky-300/25 lg:block" style={{ left: `${6 + i * 12}%`, top: `${12 + ((i * 37) % 70)}%`, animationDelay: `${-i * 1.3}s` }}>{g}</span>
      ))}
    </>
  )
}

export function CyberFx() {
  return (
    <>
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="absolute inset-0 overflow-hidden opacity-[0.07]"><div className="h-1/3 w-full bg-gradient-to-b from-transparent via-accent to-transparent" style={{ animation: 'scan 9s linear infinite' }} /></div>
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 4px)' }} />
    </>
  )
}

export function AIFx() {
  return (
    <>
      <div className="absolute left-1/2 top-[30%] h-[60vw] max-h-[720px] w-[60vw] max-w-[720px] -translate-x-1/2 rounded-full blur-[120px]" style={{ background: 'radial-gradient(closest-side, rgba(139,92,246,0.28), transparent)' }} />
      <div className="dots absolute inset-0 opacity-50" />
      <div className="spin-slow absolute left-1/2 top-[34%] hidden h-[640px] w-[640px] -translate-x-1/2 rounded-full border border-dashed border-violet-soft/20 lg:block" />
    </>
  )
}

export function ComputerFx() {
  return (
    <>
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgb(var(--accent)/0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent)/0.07) 1px, transparent 1px)', backgroundSize: '28px 28px', maskImage: 'linear-gradient(180deg, transparent, #000 25%, #000 75%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 25%, #000 75%, transparent)' }} />
      <div className="absolute -left-20 bottom-10 hidden h-48 w-72 rounded-xl border border-white/10 bg-white/[0.02] lg:block" data-speed="0.3" />
      <div className="absolute -right-16 top-24 hidden h-40 w-64 rounded-xl border border-white/10 bg-white/[0.02] lg:block" data-speed="-0.3" />
    </>
  )
}
