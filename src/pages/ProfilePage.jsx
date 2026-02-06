import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Button from '../components/ui/Button.jsx'

function ProfilePage() {
  const { currentUser, issues, events, setMockUserName } = useApp()
  const [nameInput, setNameInput] = useState(currentUser?.name ?? '')

  const reportedIssues = issues.filter((issue) =>
    (currentUser?.issuesReportedIds ?? []).includes(issue.id),
  )

  const joinedEvents = events.filter((event) =>
    (currentUser?.eventsJoinedIds ?? []).includes(event.id),
  )

  function handleSaveName(event) {
    event.preventDefault()
    setMockUserName(nameInput.trim())
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">Your civic profile</h2>
        <p className="text-sm text-slate-300">
          This is a mock profile for the hackathon demo. Authentication can be backed by Firebase or
          government identity providers in future scope.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)]">
        <form
          className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm"
          onSubmit={handleSaveName}
        >
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-200">
            Basic details (mock)
          </h3>
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              Display name
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(event) => setNameInput(event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
              placeholder="Your name on the leaderboard"
            />
            <p className="text-[11px] text-slate-500">
              This only updates local demo data. Hook this up to Firebase Auth or a civic SSO in a
              real deployment.
            </p>
          </div>
          <Button
            type="submit"
            variant="primary"
            className="px-3 py-1.5 text-xs"
          >
            Save name
          </Button>
        </form>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300 shadow-sm">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-200">
            Quick summary
          </h3>
          <p>
            Issues reported: <span className="font-semibold">{reportedIssues.length}</span>
          </p>
          <p>
            Events joined: <span className="font-semibold">{joinedEvents.length}</span>
          </p>
          <p>
            Total points: <span className="font-semibold">{currentUser?.points ?? 0}</span>
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300 shadow-sm">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-200">
            Issues you&apos;ve reported
          </h3>
          {reportedIssues.length === 0 ? (
            <p className="mt-2 text-slate-400">Your future reports will appear here.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {reportedIssues.map((issue) => (
                <li key={issue.id} className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                  <p className="text-xs font-semibold text-slate-100">{issue.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {issue.category} • {issue.status} • {issue.location}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300 shadow-sm">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-200">
            Volunteer history
          </h3>
          {joinedEvents.length === 0 ? (
            <p className="mt-2 text-slate-400">Volunteer sign-ups will show up here.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {joinedEvents.map((event) => (
                <li key={event.id} className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                  <p className="text-xs font-semibold text-slate-100">{event.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {event.date} • {event.location}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProfilePage

