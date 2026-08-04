export default function SearchBar({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-muted)]"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full min-h-[2.75rem] rounded-xl border-[1.5px] border-[var(--color-border)] bg-white py-2.5 pl-10 pr-3 text-base outline-none transition focus:border-[var(--color-brand)] focus:shadow-[0_0_0_3px_rgba(15,118,110,0.15)]"
        aria-label="Search patients"
      />
    </div>
  )
}
