function HomePage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <h2 className="bg-linear-to-r from-cyan-300 via-sky-300 to-emerald-300 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
            Ship civic impact like a startup.
          </h2>
          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            Community Maintenance Solution is a fast, mobile-first way for residents to log
            problems, for volunteers to organize, and for cities to close the loop visibly.
          </p>
          <ul className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-emerald-500/20 text-center text-[10px] font-semibold text-emerald-300">
                1
              </span>
              <span>Report issues in seconds from any device.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-sky-500/20 text-center text-[10px] font-semibold text-sky-300">
                2
              </span>
              <span>Track status from Pending to Resolved with clear timelines.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-amber-500/20 text-center text-[10px] font-semibold text-amber-300">
                3
              </span>
              <span>Join cleanup drives and earn recognition for volunteering.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-violet-500/20 text-center text-[10px] font-semibold text-violet-300">
                4
              </span>
              <span>Share responsibility for a cleaner, safer neighborhood.</span>
            </li>
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-cyan-500/15 via-sky-500/10 to-slate-900 p-4 shadow-inner">
          <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full bg-cyan-500/25 blur-3xl" />
          <div className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="relative space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
              Live civic snapshot (demo)
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-cyan-400/40 bg-slate-950/40 p-3 text-center">
                <p className="text-[11px] uppercase tracking-wide text-cyan-200/90">
                  Total Issues
                </p>
                <p className="mt-1 text-2xl font-semibold text-cyan-50">24</p>
              </div>
              <div className="rounded-xl border border-sky-500/60 bg-slate-950/40 p-3 text-center">
                <p className="text-[11px] uppercase tracking-wide text-sky-300/80">
                  In Progress
                </p>
                <p className="mt-1 text-2xl font-semibold text-sky-200">9</p>
              </div>
              <div className="rounded-xl border border-emerald-400/60 bg-slate-950/40 p-3 text-center">
                <p className="text-[11px] uppercase tracking-wide text-emerald-300/80">
                  Resolved
                </p>
                <p className="mt-1 text-2xl font-semibold text-emerald-100">13</p>
              </div>
            </div>
            <p className="text-xs text-slate-300/90">
              These are demo stats powered by mock data. In production, this dashboard can connect to
              municipal systems and live sensors.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="recent-issues-heading">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 id="recent-issues-heading" className="text-sm font-semibold text-slate-100">
            Recent community reports
          </h3>
          <p className="text-xs text-slate-400">This will be wired to live issues shortly.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {['Pothole near park entrance', 'Overflowing garbage bin', 'Broken streetlight'].map(
            (title, index) => (
              <article
                key={title}
                className="group rounded-xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm shadow-slate-950/40 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-lg"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-300">
                    {index === 0 && 'Road'}
                    {index === 1 && 'Garbage'}
                    {index === 2 && 'Electricity'}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                      index === 2
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {index === 2 ? 'In Progress' : 'Pending'}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
                <p className="mt-1 text-xs text-slate-400">
                  Reported 3–12 hours ago • Demo data only
                </p>
              </article>
            ),
          )}
        </div>
      </section>
    </div>
  )
}

export default HomePage

