const resources = [
  {
    category: 'Cleanliness',
    items: [
      {
        title: 'Smart segregation at source',
        body: 'Keep two simple bins at home: dry and wet waste. Label them clearly so guests and children can follow.',
      },
      {
        title: 'Designated bulk waste days',
        body: 'Use community pick-up days for furniture and e-waste instead of leaving them on street corners.',
      },
    ],
  },
  {
    category: 'Civic responsibility',
    items: [
      {
        title: 'Escalate respectfully, not virally',
        body: 'Report issues here first with clear details before turning to social media escalations.',
      },
      {
        title: 'Micro-stewards',
        body: 'Each lane can have 1–2 volunteers who track issues and coordinate with officials.',
      },
    ],
  },
  {
    category: 'Reporting & escalation',
    items: [
      {
        title: 'Perfect issue report',
        body: 'A strong report has: exact location, photos, severity, and how long the issue has existed.',
      },
      {
        title: 'Follow-up etiquette',
        body: 'If an issue is not resolved, add a calm update with new details instead of duplicate reports.',
      },
    ],
  },
]

function ResourcesPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">
          Educational resources &amp; guides
        </h2>
        <p className="text-sm text-slate-300">
          Help residents understand not just what to report, but how to build a culture of care.
          These cards can link out to city playbooks and NGO content.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {resources.map((group) => (
          <article
            key={group.category}
            className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm shadow-slate-950/40"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-200">
              {group.category}
            </h3>
            <ul className="mt-3 space-y-3 text-xs text-slate-200">
              {group.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-3"
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-slate-300">{item.body}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/40 p-4 text-xs text-slate-300">
        <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-200">
          Future scope: deep content integrations
        </h3>
        <p className="mt-1">
          These are placeholder tips. In production, the city can integrate verified guides, local
          language content, and short videos from trusted partners directly into this screen.
        </p>
      </section>
    </div>
  )
}

export default ResourcesPage

