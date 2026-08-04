export default function Stepper({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  suffix = '',
}) {
  function dec() {
    onChange(Math.max(min, Number(value) - step))
  }

  function inc() {
    onChange(Math.min(max, Number(value) + step))
  }

  return (
    <div className="field">
      {label && <label>{label}</label>}
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="btn btn-secondary min-h-11 min-w-11 px-0"
          onClick={dec}
          aria-label="Decrease"
          disabled={Number(value) <= min}
        >
          −
        </button>
        <div className="flex-1 text-center font-display text-2xl font-semibold tabular-nums">
          {value}
          {suffix && (
            <span className="ml-1 text-base font-sans font-medium text-[var(--color-ink-muted)]">
              {suffix}
            </span>
          )}
        </div>
        <button
          type="button"
          className="btn btn-secondary min-h-11 min-w-11 px-0"
          onClick={inc}
          aria-label="Increase"
          disabled={Number(value) >= max}
        >
          +
        </button>
      </div>
    </div>
  )
}
