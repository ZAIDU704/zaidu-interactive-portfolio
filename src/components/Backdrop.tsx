/** Fixed atmospheric lighting under the whole site; its colour follows the active chapter (--accent). */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute -right-[12%] -top-[18%] h-[80vh] w-[70vw] rounded-full blur-[110px]" style={{ background: 'radial-gradient(closest-side, rgb(var(--accent) / 0.30), transparent)' }} />
      <div className="absolute -bottom-[25%] -left-[12%] h-[70vh] w-[60vw] rounded-full blur-[120px]" style={{ background: 'radial-gradient(closest-side, rgba(139,92,246,0.20), transparent)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 80% at 50% 0%, transparent 40%, rgba(5,7,12,0.65))' }} />
    </div>
  )
}
