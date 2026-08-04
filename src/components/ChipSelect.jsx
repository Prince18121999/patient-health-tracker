export default function ChipSelect({ options, value, onChange, label }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const val = typeof opt === 'string' ? opt : opt.value
          const text = typeof opt === 'string' ? opt : opt.label
          const active = value === val
          return (
            <button
              key={val}
              type="button"
              className={`chip ${active ? 'chip-active' : ''}`}
              onClick={() => onChange(val)}
              aria-pressed={active}
            >
              {text}
            </button>
          )
        })}
      </div>
    </div>
  )
}
