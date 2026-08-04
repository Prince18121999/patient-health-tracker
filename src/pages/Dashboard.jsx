import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import SearchBar from '../components/SearchBar'
import PatientCard from '../components/PatientCard'

export default function Dashboard() {
  const { patients } = usePatients()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.phone && p.phone.toLowerCase().includes(q)),
    )
  }, [patients, query])

  return (
    <div className="page">
      <header className="mb-6 animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-brand)]">
          Patient Tracker
        </p>
        <h1 className="mt-1 font-display text-[2rem] font-semibold leading-tight tracking-tight">
          Your patients
        </h1>
        <p className="mt-1.5 text-[var(--color-ink-muted)]">
          Track food, vitals, and exercise offline.
        </p>
      </header>

      <div className="mb-4 animate-fade-up stagger-1">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name or phone"
        />
      </div>

      <Link
        to="/patients/new"
        className="btn btn-primary btn-block mb-6 animate-fade-up stagger-2"
      >
        + Add Patient
      </Link>

      {filtered.length === 0 ? (
        <div className="surface px-5 py-10 text-center animate-fade-up stagger-3">
          <p className="font-display text-xl font-semibold">
            {patients.length === 0 ? 'No patients yet' : 'No matches'}
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            {patients.length === 0
              ? 'Add your first patient to start logging health data.'
              : 'Try a different name or phone number.'}
          </p>
          {patients.length === 0 && (
            <Link to="/patients/new" className="btn btn-secondary mt-5">
              Add Patient
            </Link>
          )}
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((patient, i) => (
            <li
              key={patient.id}
              className={`animate-fade-up stagger-${Math.min(i + 1, 4)}`}
            >
              <PatientCard patient={patient} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
