import { Link } from 'react-router-dom'

export default function CategoryCard({ to, title, description, accent }) {
  return (
    <Link
      to={to}
      className="surface flex min-h-[5.5rem] flex-col justify-center gap-1 px-4 py-4 transition hover:border-[var(--color-brand)] active:scale-[0.99]"
    >
      <span
        className="inline-block h-1.5 w-8 rounded-full"
        style={{ background: accent }}
        aria-hidden
      />
      <span className="font-display text-lg font-semibold text-[var(--color-ink)]">
        {title}
      </span>
      <span className="text-sm text-[var(--color-ink-muted)]">{description}</span>
    </Link>
  )
}
