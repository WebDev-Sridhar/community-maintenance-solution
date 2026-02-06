function Badge({ tone = 'neutral', children, className = '' }) {
  const base =
    'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide'

  const tones = {
    neutral: 'bg-slate-800 text-slate-200',
    pending: 'bg-amber-500/15 text-amber-300',
    progress: 'bg-sky-500/15 text-sky-300',
    resolved: 'bg-emerald-500/15 text-emerald-300',
    low: 'bg-slate-700 text-slate-100',
    medium: 'bg-amber-500/20 text-amber-200',
    high: 'bg-rose-500/25 text-rose-200',
  }

  const toneClasses = tones[tone] ?? tones.neutral

  return <span className={`${base} ${toneClasses} ${className}`}>{children}</span>
}

export default Badge

