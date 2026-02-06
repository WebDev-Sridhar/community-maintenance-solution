function Button({ variant = 'primary', className = '', children, ...props }) {
  const base =
    'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60'

  const variants = {
    primary:
      'bg-linear-to-r from-cyan-400 via-sky-400 to-emerald-400 text-slate-950 shadow-sm shadow-cyan-500/40 hover:brightness-110',
    subtle: 'bg-slate-900 text-slate-100 hover:bg-slate-800 border border-slate-700',
    ghost: 'bg-transparent text-slate-200 hover:bg-slate-800',
  }

  const variantClasses = variants[variant] ?? variants.primary

  return (
    <button className={`${base} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button

