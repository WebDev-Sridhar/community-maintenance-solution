import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'

function IssueCard({ issue }) {
  const priorityTone =
    issue.priority === 'High' ? 'high' : issue.priority === 'Medium' ? 'medium' : 'low'
  const statusTone =
    issue.status === 'Resolved'
      ? 'resolved'
      : issue.status === 'In Progress'
        ? 'progress'
        : 'pending'

  return (
    <Link
      to={`/issues/${issue.id}`}
      className="group flex flex-col rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-left shadow-sm shadow-slate-950/40 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-300">
          {issue.category}
        </span>
        <div className="flex items-center gap-1.5">
          <Badge tone={priorityTone}>{issue.priority} priority</Badge>
          <Badge tone={statusTone}>{issue.status}</Badge>
        </div>
      </div>
      <h3 className="text-sm font-semibold text-slate-50 line-clamp-2">{issue.title}</h3>
      <p className="mt-1 text-xs text-slate-400 line-clamp-3">{issue.description}</p>
      <p className="mt-3 text-[11px] text-slate-500">
        {issue.location} •{' '}
        {issue.reporterName ? `Reported by ${issue.reporterName}` : 'Anonymous report'}
      </p>
    </Link>
  )
}

export default IssueCard

