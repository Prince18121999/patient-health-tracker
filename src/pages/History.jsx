import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import BottomNav from '../components/BottomNav'
import HealthBadge from '../components/HealthBadge'
import ConfirmDialog from '../components/ConfirmDialog'
import { capitalize, formatRelativeGroup } from '../utils/format'
import {
  getBpStatus,
  getGlucoseStatus,
  getSpo2Status,
  getTempStatus,
} from '../utils/healthIndicators'

function EntryBody({ entry }) {
  if (entry.type === 'food') {
    return (
      <div className="space-y-1 text-sm">
        <p>
          <span className="font-semibold">{capitalize(entry.mealType)}</span>
          {entry.items ? ` · ${entry.items}` : ''}
        </p>
        {entry.waterGlasses > 0 && (
          <p className="text-[var(--color-ink-muted)]">
            Water: {entry.waterGlasses} glass{entry.waterGlasses === 1 ? '' : 'es'}
          </p>
        )}
        {entry.notes && (
          <p className="text-[var(--color-ink-muted)]">{entry.notes}</p>
        )}
      </div>
    )
  }

  if (entry.type === 'exercise') {
    const name =
      entry.activity === 'other' && entry.customName
        ? entry.customName
        : capitalize(entry.activity)
    return (
      <div className="space-y-1 text-sm">
        <p>
          <span className="font-semibold">{name}</span>
          {' · '}
          {entry.durationMinutes} min
        </p>
        {entry.notes && (
          <p className="text-[var(--color-ink-muted)]">{entry.notes}</p>
        )}
      </div>
    )
  }

  if (entry.type === 'health') {
    return (
      <div className="flex flex-wrap gap-2">
        {(entry.bpSystolic || entry.bpDiastolic) && (
          <HealthBadge status={getBpStatus(entry.bpSystolic, entry.bpDiastolic)}>
            BP {entry.bpSystolic || '—'}/{entry.bpDiastolic || '—'}
          </HealthBadge>
        )}
        {entry.glucose != null && entry.glucose !== '' && (
          <HealthBadge status={getGlucoseStatus(entry.glucose)}>
            Glucose {entry.glucose}
          </HealthBadge>
        )}
        {entry.weight != null && entry.weight !== '' && (
          <HealthBadge>{entry.weight} kg</HealthBadge>
        )}
        {entry.temperature != null && entry.temperature !== '' && (
          <HealthBadge status={getTempStatus(entry.temperature)}>
            {entry.temperature}°C
          </HealthBadge>
        )}
        {entry.spo2 != null && entry.spo2 !== '' && (
          <HealthBadge status={getSpo2Status(entry.spo2)}>
            SpO₂ {entry.spo2}%
          </HealthBadge>
        )}
        {entry.notes && (
          <p className="w-full text-sm text-[var(--color-ink-muted)]">
            {entry.notes}
          </p>
        )}
      </div>
    )
  }

  return null
}

const TYPE_LABEL = {
  food: 'Food',
  health: 'Health',
  exercise: 'Exercise',
}

const TYPE_COLOR = {
  food: 'bg-teal-100 text-teal-800',
  health: 'bg-cyan-100 text-cyan-800',
  exercise: 'bg-sky-100 text-sky-800',
}

export default function History() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPatient, getEntriesForPatient, deleteEntry } = usePatients()
  const patient = getPatient(id)
  const entries = getEntriesForPatient(id)
  const [deleteId, setDeleteId] = useState(null)

  const groups = useMemo(() => {
    const map = new Map()
    for (const entry of entries) {
      if (!map.has(entry.date)) map.set(entry.date, [])
      map.get(entry.date).push(entry)
    }
    return [...map.entries()]
  }, [entries])

  if (!patient) {
    return (
      <div className="page">
        <PageHeader title="Patient not found" backTo="/" />
        <Link to="/" className="btn btn-primary">
          Back to dashboard
        </Link>
      </div>
    )
  }

  function confirmDelete() {
    if (deleteId) {
      deleteEntry(deleteId)
      setDeleteId(null)
    }
  }

  return (
    <>
      <div className="page">
        <PageHeader
          title="History"
          subtitle={patient.name}
          backTo={`/patients/${id}`}
        />

        {groups.length === 0 ? (
          <div className="surface px-5 py-10 text-center animate-fade-up">
            <p className="font-display text-xl font-semibold">No logs yet</p>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
              Record food, health, or exercise to see them here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {groups.map(([date, dayEntries], gi) => (
              <section key={date} className={`animate-fade-up stagger-${Math.min(gi + 1, 4)}`}>
                <h2 className="mb-2 font-display text-lg font-semibold">
                  {formatRelativeGroup(date)}
                </h2>
                <ul className="flex flex-col gap-2">
                  {dayEntries.map((entry) => (
                    <li key={entry.id} className="surface px-4 py-3.5">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-semibold ${TYPE_COLOR[entry.type]}`}
                        >
                          {TYPE_LABEL[entry.type]}
                        </span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            className="btn btn-ghost min-h-11 px-3 text-sm"
                            onClick={() =>
                              navigate(`/patients/${id}/entries/${entry.id}/edit`)
                            }
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost min-h-11 px-3 text-sm text-[var(--color-danger)]"
                            onClick={() => setDeleteId(entry.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <EntryBody entry={entry} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
      <ConfirmDialog
        open={!!deleteId}
        title="Delete entry?"
        message="This log will be permanently removed."
        confirmLabel="Delete"
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
    </>
  )
}
