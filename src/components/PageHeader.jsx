import { Link } from 'react-router-dom'

export default function PageHeader({ title, subtitle, backTo, action }) {
  return (
    <header className="mb-5">
      {backTo && (
        <Link
          to={backTo}
          className="mb-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[var(--color-brand)]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </Link>
      )}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-[1.75rem] font-semibold leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
    </header>
  )
}
