import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import { useApp } from '../context/AppContext.jsx'

const categories = ['Road', 'Garbage', 'Water', 'Electricity', 'Public Space']
const priorities = ['Low', 'Medium', 'High']

function ReportIssuePage() {
  const { reportIssue } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'Medium',
    location: '',
    reporterName: '',
    imageUrl: '',
  })
  const [errors, setErrors] = useState({})
  const [submittedIssueId, setSubmittedIssueId] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const nextErrors = {}
    if (!form.title.trim()) nextErrors.title = 'Please add a short title.'
    if (form.description.trim().length < 20)
      nextErrors.description = 'Describe the issue in at least 20 characters.'
    if (!form.category) nextErrors.category = 'Select a category.'
    if (!form.location.trim()) nextErrors.location = 'Share a nearby landmark or address.'
    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const issue = reportIssue(form)
    setSubmittedIssueId(issue.id)
    setErrors({})
  }

  const hasSuccess = Boolean(submittedIssueId)

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">Report a new issue</h2>
        <p className="text-sm text-slate-300">
          Share clear details so authorities and volunteers can respond quickly. You can keep your
          name optional if you prefer.
        </p>
      </header>

      {hasSuccess && (
        <div
          className="rounded-xl border border-emerald-500/60 bg-emerald-500/10 p-3 text-sm text-emerald-100"
          role="status"
        >
          <p className="font-medium">Thank you for reporting this issue.</p>
          <p className="mt-1 text-xs text-emerald-50/80">
            Your report is now visible on the Issues dashboard. For this demo, updates are mock,
            but in production this can sync with municipal workflows.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="primary"
              onClick={() => navigate(`/issues/${submittedIssueId}`)}
            >
              View issue details
            </Button>
            <Button
              variant="subtle"
              onClick={() => {
                setForm({
                  title: '',
                  description: '',
                  category: '',
                  priority: 'Medium',
                  location: '',
                  reporterName: '',
                  imageUrl: '',
                })
                setSubmittedIssueId(null)
              }}
            >
              Report another
            </Button>
          </div>
        </div>
      )}

      <form
        className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm shadow-slate-950/40 sm:p-6"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Report maintenance issue form"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Issue title<span className="text-rose-400"> *</span>
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/50"
              placeholder="E.g. Pothole near school gate"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {errors.title && (
              <p id="title-error" className="text-[11px] text-rose-300">
                {errors.title}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Category<span className="text-rose-400"> *</span>
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none ring-0 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/50"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'category-error' : undefined}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p id="category-error" className="text-[11px] text-rose-300">
                {errors.category}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
            Description<span className="text-rose-400"> *</span>
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/50"
            placeholder="Explain what is wrong, how long it has been an issue, and why it matters."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'description-error' : undefined}
          />
          {errors.description && (
            <p id="description-error" className="text-[11px] text-rose-300">
              {errors.description}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Priority
            </label>
            <div className="inline-flex rounded-full border border-slate-700 bg-slate-950 p-1 text-xs">
              {priorities.map((priority) => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, priority }))}
                  className={`px-3 py-1 rounded-full transition ${
                    form.priority === priority
                      ? 'bg-emerald-500 text-emerald-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                  aria-pressed={form.priority === priority}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Location / landmark<span className="text-rose-400"> *</span>
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/50"
              placeholder="E.g. Near Block C gate, opposite grocery store"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? 'location-error' : undefined}
            />
            {errors.location && (
              <p id="location-error" className="text-[11px] text-rose-300">
                {errors.location}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Your name (optional)
            </label>
            <input
              type="text"
              name="reporterName"
              value={form.reporterName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/50"
              placeholder="Leave blank to report anonymously"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Image link (optional)
            </label>
            <input
              type="url"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-950/40 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/50"
              placeholder="Paste an image URL or leave empty for now"
            />
            <p className="text-[11px] text-slate-500">
              For hackathon demo, uploads are mocked. This can connect to cloud storage or Firebase
              in future scope.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <p className="text-[11px] text-slate-500">
            Fields marked with <span className="text-rose-400">*</span> are required.
          </p>
          <Button type="submit" variant="primary">
            Submit report
          </Button>
        </div>
      </form>
    </div>
  )
}

export default ReportIssuePage

