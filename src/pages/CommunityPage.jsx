import Button from '../components/ui/Button.jsx'
import { useApp } from '../context/AppContext.jsx'

function CommunityPage() {
  const { events, signupForEvent } = useApp()

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">
          Volunteer &amp; community action
        </h2>
        <p className="text-sm text-slate-300">
          Join local clean-ups, awareness walks, and maintenance drives. Each event tracks
          volunteers and impact for your neighborhood.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {events.map((event) => {
          const isFull = event.volunteersCount >= event.capacity
          const isOpen = event.status === 'Open' && !isFull
          return (
            <article
              key={event.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm shadow-slate-950/40"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-50">{event.title}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                    isOpen
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : isFull
                        ? 'bg-slate-700 text-slate-100'
                        : 'bg-slate-800 text-slate-200'
                  }`}
                >
                  {isOpen ? 'Open' : isFull ? 'Full' : event.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-300">{event.description}</p>
              <p className="mt-2 text-[11px] text-slate-400">
                {event.date} • {event.location}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Volunteers: {event.volunteersCount} / {event.capacity}
              </p>
              <div className="mt-3 flex justify-end">
                <Button
                  type="button"
                  variant="primary"
                  className="px-3 py-1.5 text-xs"
                  disabled={!isOpen}
                  onClick={() => signupForEvent(event.id)}
                >
                  {isOpen ? 'Sign up to volunteer' : 'Slots filled'}
                </Button>
              </div>
            </article>
          )
        })}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300">
        <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-200">
          Future scope: partner with city agencies
        </h3>
        <p className="mt-1">
          Events here are powered by mock data. In production this module can sync with city
          schedules, school outreach, and CSR programs to coordinate large-scale action.
        </p>
      </section>
    </div>
  )
}

export default CommunityPage

