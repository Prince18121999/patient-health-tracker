import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import CategoryCard from '../components/CategoryCard'
import ConfirmDialog from '../components/ConfirmDialog'
import ChipSelect from '../components/ChipSelect'
import { capitalize } from '../utils/format'
import BottomNav from '../components/BottomNav'

const GENDERS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'other', label: 'Other' },
]

export default function PatientDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPatient, updatePatient, deletePatient, getEntriesForPatient } =
    usePatients()
  const patient = getPatient(id)
  const [editing, setEditing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [form, setForm] = useState(null)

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

  const entryCount = getEntriesForPatient(id).length

  function startEdit() {
    setForm({
      name: patient.name,
      age: String(patient.age),
      gender: patient.gender,
      phone: patient.phone || '',
      medicalNotes: patient.medicalNotes || '',
    })
    setEditing(true)
  }

  function saveEdit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.age) return
    updatePatient(id, form)
    setEditing(false)
  }

  function handleDelete() {
    deletePatient(id)
    navigate('/')
  }

  return (
    <>
      <div className="page">
        <PageHeader
          title={patient.name}
          subtitle={`${patient.age} yrs · ${capitalize(patient.gender)}`}
          backTo="/"
          action={
            !editing && (
              <button type="button" className="btn btn-secondary" onClick={startEdit}>
                Edit
              </button>
            )
          }
        />

        {editing ? (
          <form onSubmit={saveEdit} className="flex flex-col gap-4 animate-fade-up">
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="age">Age</label>
              <input
                id="age"
                type="number"
                min="0"
                max="150"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                required
              />
            </div>
            <ChipSelect
              label="Gender"
              options={GENDERS}
              value={form.gender}
              onChange={(v) => setForm({ ...form, gender: v })}
            />
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="notes">Medical notes</label>
              <textarea
                id="notes"
                value={form.medicalNotes}
                onChange={(e) =>
                  setForm({ ...form, medicalNotes: e.target.value })
                }
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-ghost flex-1"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary flex-1">
                Save
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="surface mb-5 space-y-3 px-4 py-4 animate-fade-up">
              {patient.phone && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                    Phone
                  </p>
                  <p className="mt-0.5">{patient.phone}</p>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Medical notes
                </p>
                <p className="mt-0.5 whitespace-pre-wrap text-[var(--color-ink)]">
                  {patient.medicalNotes || 'None recorded'}
                </p>
              </div>
              <p className="text-sm text-[var(--color-ink-muted)]">
                {entryCount} log{entryCount === 1 ? '' : 's'} recorded
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="animate-fade-up stagger-1">
                <CategoryCard
                  to={`/patients/${id}/food`}
                  title="Food"
                  description="Meals & water"
                  accent="#0f766e"
                />
              </div>
              <div className="animate-fade-up stagger-2">
                <CategoryCard
                  to={`/patients/${id}/health`}
                  title="Health"
                  description="Vitals"
                  accent="#0e7490"
                />
              </div>
              <div className="animate-fade-up stagger-3">
                <CategoryCard
                  to={`/patients/${id}/exercise`}
                  title="Exercise"
                  description="Activity"
                  accent="#0369a1"
                />
              </div>
              <div className="animate-fade-up stagger-4">
                <CategoryCard
                  to={`/patients/${id}/history`}
                  title="History"
                  description="All logs"
                  accent="#475569"
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-danger btn-block mt-6"
              onClick={() => setConfirmDelete(true)}
            >
              Delete patient
            </button>
          </>
        )}
      </div>

      <BottomNav />

      <ConfirmDialog
        open={confirmDelete}
        title="Delete patient?"
        message="This removes the patient and all their food, health, and exercise logs. This cannot be undone."
        confirmLabel="Delete"
        onCancel={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
      />
    </>
  )
}
