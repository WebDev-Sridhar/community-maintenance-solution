import Badge from '../ui/Badge.jsx'

function Step({ label, active, done }) {
  return (
    <div className="flex flex-1 flex-col items-center text-center text-xs">
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-semibold ${
          done
            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
            : active
              ? 'border-sky-400 bg-sky-500/20 text-sky-100'
              : 'border-slate-600 bg-slate-900 text-slate-300'
        }`}
        aria-hidden="true"
      >
        {done ? '✓' : active ? '●' : '•'}
      </div>
      <span className="mt-1 text-[11px] text-slate-300">{label}</span>
    </div>
  )
}

function IssueTimeline({ status }) {
  const currentIndex =
    status === 'Resolved' ? 2 : status === 'In Progress' ? 1 : status === 'Pending' ? 0 : 0

  const steps = ['Reported', 'In Progress', 'Resolved']

  return (
    <section aria-label="Issue status timeline">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2">
          {steps.map((step, index) => (
            <div key={step} className="flex flex-1 items-center gap-2">
              <Step
                label={step}
                active={index === currentIndex}
                done={index < currentIndex}
              />
              {index < steps.length - 1 && (
                <div
                  className={`h-px flex-1 ${
                    index < currentIndex ? 'bg-emerald-400' : 'bg-slate-600'
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
        <Badge
          tone={
            status === 'Resolved'
              ? 'resolved'
              : status === 'In Progress'
                ? 'progress'
                : 'pending'
          }
        >
          {status}
        </Badge>
      </div>
    </section>
  )
}

export default IssueTimeline

