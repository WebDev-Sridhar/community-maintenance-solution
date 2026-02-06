import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import IssueTimeline from '../components/issues/IssueTimeline.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'

function IssueDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { issues, addIssueComment, updateIssueStatus } = useApp()
  const [comment, setComment] = useState('')

  const issue = issues.find((item) => item.id === id)

  if (!issue) {
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-50">Issue not found</p>
        <p className="text-sm text-slate-300">
          This issue may have been removed from the demo data. Head back to the dashboard to browse
          active reports.
        </p>
        <Button
          variant="subtle"
          onClick={() => navigate('/issues')}
        >
          Back to issues
        </Button>
      </div>
    )
  }

  const priorityTone =
    issue.priority === 'High' ? 'high' : issue.priority === 'Medium' ? 'medium' : 'low'

  function handleAddComment(event) {
    event.preventDefault()
    if (!comment.trim()) return
    addIssueComment(issue.id, comment.trim())
    setComment('')
  }

  function handleStatusChange(event) {
    const { value } = event.target
    if (!value) return
    updateIssueStatus(issue.id, value)
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-xs text-slate-400 underline-offset-2 hover:text-slate-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Back
        </button>
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">{issue.title}</h2>
        <p className="text-xs text-slate-300">
          {issue.location} •{' '}
          {issue.reporterName ? `Reported by ${issue.reporterName}` : 'Anonymous report'}
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-300">
                {issue.category}
              </span>
              <Badge tone={priorityTone}>{issue.priority} priority</Badge>
              <select
                value={issue.status}
                onChange={handleStatusChange}
                className="ml-auto max-w-36 rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                aria-label="Update issue status (demo control)"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <IssueTimeline status={issue.status} />
            <p className="text-sm text-slate-200">{issue.description}</p>
            <p className="text-[11px] text-slate-500">
              Status control is for demo only. In a real deployment, this would be restricted to
              municipal staff or authorized volunteers, and synced with government workflows.
            </p>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-200">
              Comments &amp; updates
            </h3>
            {issue.updates?.length ? (
              <ul className="mt-3 space-y-3 text-xs">
                {issue.updates.map((update) => (
                  <li
                    key={update.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/80 p-3"
                  >
                    <p className="text-[11px] font-semibold text-emerald-200">
                      {update.author}
                    </p>
                    <p className="mt-1 text-slate-200">{update.message}</p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {new Date(update.createdAt).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-slate-400">
                No updates yet. Authorities and volunteers can post progress notes here.
              </p>
            )}
          </div>

          <form
            className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm"
            onSubmit={handleAddComment}
            aria-label="Add a new comment"
          >
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-200">
              Add a quick update (demo)
            </label>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={3}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-50 shadow-inner shadow-slate-950/40 outline-none placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
              placeholder="Share a comment as a community member or authority."
            />
            <div className="flex justify-end">
              <Button
                type="submit"
                variant="primary"
                className="px-3 py-1.5 text-xs"
              >
                Post update
              </Button>
            </div>
          </form>
        </aside>
      </section>
    </div>
  )
}

export default IssueDetailsPage

