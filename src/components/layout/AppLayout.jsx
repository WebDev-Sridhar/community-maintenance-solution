import { NavLink, Outlet } from 'react-router-dom'

const navLinkBase =
  'inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950'

function AppLayout() {
  return (
    <div className="min-h-screen text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              CivicTech • Beta
            </p>
            <h1 className="mt-1 text-xl font-semibold text-slate-50 sm:text-2xl">
              Community Maintenance Studio
            </h1>
          </div>
          <NavLink
            to="/report"
            className={`${navLinkBase} bg-linear-to-r from-cyan-400 via-sky-400 to-emerald-400 text-slate-950 shadow-sm shadow-cyan-500/40 hover:brightness-110`}
          >
            Report an Issue
          </NavLink>
        </header>

        <nav
          className="mb-4 flex flex-wrap items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-2 py-1 text-xs shadow-sm shadow-slate-950/30"
          aria-label="Primary navigation"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-slate-100 text-slate-950'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-cyan-200'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/issues"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-slate-100 text-slate-950'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-cyan-200'
              }`
            }
          >
            Issues
          </NavLink>
          <NavLink
            to="/community"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-slate-100 text-slate-950'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-cyan-200'
              }`
            }
          >
            Community
          </NavLink>
          <NavLink
            to="/rewards"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-slate-100 text-slate-950'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-cyan-200'
              }`
            }
          >
            Rewards
          </NavLink>
          <NavLink
            to="/resources"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-slate-100 text-slate-950'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-cyan-200'
              }`
            }
          >
            Resources
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive ? 'bg-slate-100 text-slate-950' : 'text-slate-200 hover:bg-slate-800'
              }`
            }
          >
            Profile
          </NavLink>
        </nav>

        <main className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/75 p-4 shadow-xl shadow-slate-950/60 backdrop-blur-lg sm:p-6">
          <Outlet />
        </main>

        <footer className="mt-4 flex items-center justify-between gap-4 border-t border-slate-800 pt-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Civic Care Lab</p>
          <p>Future-ready: municipal integration &amp; real-time updates</p>
        </footer>
      </div>
    </div>
  )
}

export default AppLayout

