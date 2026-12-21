import type { ReactNode } from 'react'

/** Browser-style window chrome used for concept mockups. */
export function BrowserWindow({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/12 bg-[#0a0e17] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" /></span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-black/40 px-3 py-1 font-mono text-[0.66rem] text-white/45">{title}</span>
      </div>
      {children}
    </div>
  )
}
