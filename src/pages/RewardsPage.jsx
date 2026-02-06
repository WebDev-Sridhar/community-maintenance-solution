import { useMemo } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Badge from '../components/ui/Badge.jsx'

function getBadge(points) {
  if (points >= 300) return { label: 'Gold Champion', tone: 'resolved' }
  if (points >= 150) return { label: 'Silver Steward', tone: 'progress' }
  if (points >= 50) return { label: 'Bronze Ally', tone: 'pending' }
  return { label: 'New Member', tone: 'neutral' }
}

function RewardsPage() {
  const { currentUser, leaderboard } = useApp()

  const sortedLeaderboard = useMemo(
    () =>
      [...leaderboard, currentUser]
        .filter(Boolean)
        .reduce((acc, entry) => {
          const exists = acc.find((item) => item.id === entry.id)
          if (!exists) acc.push(entry)
          return acc
        }, [])
        .sort((a, b) => b.points - a.points),
    [leaderboard, currentUser],
  )

  const currentBadge = getBadge(currentUser?.points ?? 0)

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">
          Rewards &amp; recognition
        </h2>
        <p className="text-sm text-slate-300">
          Every report and volunteer action earns points. Celebrate the residents who keep the city
          clean, safe, and responsive.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-4 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-200">
              Your impact snapshot
            </h3>
            <p className="mt-2 text-2xl font-semibold text-emerald-50">
              {currentUser?.points ?? 0} points
            </p>
            <p className="mt-1 text-sm text-emerald-100">
              You&apos;ve unlocked the{' '}
              <span className="font-semibold">{currentBadge.label}</span> badge.
            </p>
            <p className="mt-2 text-xs text-emerald-50/80">
              +10 points per issue reported • +15 points per volunteer event joined • future scope:
              +20 for verified resolutions by ward staff.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs shadow-sm">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-200">
            How the badge system works
          </h3>
          <ul className="mt-2 space-y-1.5 text-slate-300">
            <li>
              <span className="font-semibold">Bronze Ally</span> – 50+ points • Regular reporter or
              volunteer.
            </li>
            <li>
              <span className="font-semibold">Silver Steward</span> – 150+ points • Consistently
              active in multiple wards.
            </li>
            <li>
              <span className="font-semibold">Gold Champion</span> – 300+ points • Leads initiatives
              and mobilizes the community.
            </li>
          </ul>
          <p className="mt-2 text-[11px] text-slate-500">
            In a live rollout, points can be linked to certificates, appreciation events, or civic
            awards in partnership with local governments.
          </p>
        </div>
      </section>

      <section aria-label="Leaderboard" className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-100">Community leaderboard (demo)</h3>
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 text-xs shadow-sm">
          <div className="grid grid-cols-[auto_1fr_auto_auto] gap-2 border-b border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
            <span>#</span>
            <span>Name</span>
            <span>Points</span>
            <span>Badge</span>
          </div>
          {sortedLeaderboard.map((entry, index) => {
            const badge = getBadge(entry.points)
            const isCurrent = entry.id === currentUser?.id
            return (
              <div
                key={entry.id}
                className={`grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 px-3 py-2 ${
                  isCurrent ? 'bg-emerald-500/10' : index % 2 === 0 ? 'bg-slate-950/60' : ''
                }`}
              >
                <span className="text-[11px] text-slate-400">{index + 1}</span>
                <span className={`text-xs ${isCurrent ? 'font-semibold text-emerald-50' : ''}`}>
                  {entry.name}
                  {isCurrent && ' (you)'}
                </span>
                <span className="text-xs text-slate-100">{entry.points}</span>
                <Badge tone={badge.tone}>{badge.label}</Badge>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default RewardsPage

