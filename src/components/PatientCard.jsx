import { Link } from 'react-router-dom'
import { capitalize } from '../utils/format'

export default function PatientCard({ patient }) {
  return (
    <Link
      to={`/patients/${patient.id}`}
      className="surface flex min-h-[4.5rem] items-center gap-3 px-4 py-3.5 transition hover:border-[var(--color-brand)] active:scale-[0.99]"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-soft)] font-display text-lg font-semibold text-[var(--color-brand)]">
        {patient.name?.charAt(0)?.toUpperCase() || '?'}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-[var(--color-ink)]">
          {patient.name}
        </p>
        <p className="mt-0.5 text-sm text-[var(--color-ink-muted)]">
          {patient.age} yrs · {capitalize(patient.gender)}
          {patient.phone ? ` · ${patient.phone}` : ''}
        </p>
      </div>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="shrink-0 text-[var(--color-ink-muted)]"
      >
        <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
