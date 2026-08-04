import { NavLink, useParams } from 'react-router-dom'

const links = [
  {
    key: 'home',
    label: 'Home',
    to: (id) => `/patients/${id}`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
  },
  {
    key: 'food',
    label: 'Food',
    to: (id) => `/patients/${id}/food`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11h16" />
        <path d="M5 11c0 5 2 9 7 9s7-4 7-9" />
        <path d="M12 3v4" />
      </svg>
    ),
  },
  {
    key: 'health',
    label: 'Health',
    to: (id) => `/patients/${id}/health`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
      </svg>
    ),
  },
  {
    key: 'exercise',
    label: 'Exercise',
    to: (id) => `/patients/${id}/exercise`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5h3v11h-3zM14.5 6.5h3v11h-3z" />
        <path d="M9.5 12h5" />
        <path d="M4 9v6M20 9v6" />
      </svg>
    ),
  },
  {
    key: 'history',
    label: 'History',
    to: (id) => `/patients/${id}/history`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
]

export default function BottomNav() {
  const { id } = useParams()
  if (!id) return null

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-white/90 backdrop-blur-md"
      aria-label="Patient navigation"
    >
      <div className="mx-auto flex max-w-[32rem] items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)]">
        {links.map((link) => (
          <NavLink
            key={link.key}
            to={link.to(id)}
            end={link.key === 'home'}
            className={({ isActive }) =>
              [
                'flex min-h-[3.5rem] min-w-[3.5rem] flex-1 flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium transition-colors',
                isActive
                  ? 'text-[var(--color-brand)]'
                  : 'text-[var(--color-ink-muted)]',
              ].join(' ')
            }
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
