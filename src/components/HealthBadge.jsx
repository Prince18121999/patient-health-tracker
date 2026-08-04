import { STATUS_STYLES } from '../utils/healthIndicators'

export default function HealthBadge({ status, children }) {
  if (!status || !STATUS_STYLES[status]) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-medium text-slate-700">
        {children}
      </span>
    )
  }

  const style = STATUS_STYLES[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium ${style.bg} ${style.text}`}
      title={style.label}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden />
      {children}
      <span className="opacity-70">· {style.label}</span>
    </span>
  )
}
