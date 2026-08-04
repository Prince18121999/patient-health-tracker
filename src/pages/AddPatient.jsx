import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import ChipSelect from '../components/ChipSelect'

const GENDERS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'other', label: 'Other' },
]

export default function AddPatient() {
  const navigate = useNavigate()
  const { addPatient } = usePatients()
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: 'female',
    phone: '',
    medicalNotes: '',
  })

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.age) return
    const patient = addPatient(form)
    navigate(`/patients/${patient.id}`)
  }

  const valid = form.name.trim() && form.age

  return (
    <div className="page">
      <PageHeader
        title="Add patient"
        subtitle="Basic profile for tracking"
        backTo="/"
      />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fade-up">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Priya Sharma"
            required
            autoFocus
          />
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            inputMode="numeric"
            min="0"
            max="150"
            value={form.age}
            onChange={(e) => update('age', e.target.value)}
            placeholder="Years"
            required
          />
        </div>

        <ChipSelect
          label="Gender"
          options={GENDERS}
          value={form.gender}
          onChange={(v) => update('gender', v)}
        />

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="Optional"
          />
        </div>

        <div className="field">
          <label htmlFor="notes">Medical notes</label>
          <textarea
            id="notes"
            value={form.medicalNotes}
            onChange={(e) => update('medicalNotes', e.target.value)}
            placeholder="Allergies, conditions, medications…"
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block mt-2" disabled={!valid}>
          Save patient
        </button>
      </form>
    </div>
  )
}
