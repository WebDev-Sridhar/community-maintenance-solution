import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import IssueCard from '../components/issues/IssueCard.jsx'
import Button from '../components/ui/Button.jsx'

const categoryOptions = ['All', 'Road', 'Garbage', 'Water', 'Electricity', 'Public Space']
const statusOptions = ['All', 'Pending', 'In Progress', 'Resolved']
const priorityOptions = ['All', 'Low', 'Medium', 'High']

function IssuesDashboardPage() {
  const { issues, stats } = useApp()
  const [filters, setFilters] = useState({
    category: 'All',
    status: 'All',
    priority: 'All',
  })

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const categoryMatch = filters.category === 'All' || issue.category === filters.category
      const statusMatch = filters.status === 'All' || issue.status === filters.status
      const priorityMatch = filters.priority === 'All' || issue.priority === filters.priority
      return categoryMatch && statusMatch && priorityMatch
    })
  }, [issues, filters])

  function handleFilterChange(event) {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  function clearFilters() {
    setFilters({ category: 'All', status: 'All', priority: 'All' })
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">Issues dashboard</h2>
        <p className="text-sm text-slate-300">
          Explore all reported issues, filter by category, status, and priority, and drill into
          detailed timelines.
        </p>
      </header>

      <section
        aria-label="Issue statistics"
        className="grid gap-3 text-xs sm:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Total Issues
          </p>
          <p className="mt-1 text-2xl font-semibold text-slate-50">{stats.total}</p>
        </div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-300/90">
            Resolved
          </p>
          <p className="mt-1 text-2xl font-semibold text-emerald-100">{stats.resolved}</p>
        </div>
        <div className="rounded-xl border border-sky-500/40 bg-sky-500/5 p-3 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-300/90">
            In Progress
          </p>
          <p className="mt-1 text-2xl font-semibold text-sky-100">{stats.inProgress}</p>
        </div>
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-3 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-300/90">
            Pending
          </p>
          <p className="mt-1 text-2xl font-semibold text-amber-100">{stats.pending}</p>
        </div>
      </section>

      <section
        aria-label="Issue filters"
        className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-3 text-xs shadow-sm sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="grid flex-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              Category
            </label>
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="w-full rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-50 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              Status
            </label>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="w-full rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-50 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              Priority
            </label>
            <select
              name="priority"
              value={filters.priority}
              onChange={handleFilterChange}
              className="w-full rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-50 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
            >
              {priorityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            className="px-3 py-1.5 text-[11px]"
            onClick={clearFilters}
          >
            Clear filters
          </Button>
        </div>
      </section>

      <section aria-label="Issue list" className="space-y-3">
        {filteredIssues.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center text-sm text-slate-300">
            <p>No issues match these filters yet.</p>
            <p className="mt-1 text-xs text-slate-500">
              Try widening the filters or submit a new report to see it appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default IssuesDashboardPage

