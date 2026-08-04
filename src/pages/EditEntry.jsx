import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import ChipSelect from '../components/ChipSelect'
import Stepper from '../components/Stepper'
import BottomNav from '../components/BottomNav'

const MEALS = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' },
]

const ACTIVITIES = [
  { value: 'walking', label: 'Walking' },
  { value: 'running', label: 'Running' },
  { value: 'yoga', label: 'Yoga' },
  { value: 'cycling', label: 'Cycling' },
  { value: 'strength', label: 'Strength' },
  { value: 'other', label: 'Other' },
]

export default function EditEntry() {
  const { id, entryId } = useParams()
  const navigate = useNavigate()
  const { getPatient, getEntry, updateEntry } = usePatients()
  const patient = getPatient(id)
  const entry = getEntry(entryId)

  const [form, setForm] = useState(() => {
    if (!entry) return null
    return { ...entry }
  })

  if (!patient || !entry || !form || entry.patientId !== id) {
    return (
      <div className="page">
        <PageHeader title="Entry not found" backTo={`/patients/${id}/history`} />
        <Link to={`/patients/${id}/history`} className="btn btn-primary">
          Back to history
        </Link>
      </div>
    )
  }

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    updateEntry(entryId, {
      patientId: id,
      date: form.date,
      type: entry.type,
      mealType: form.mealType,
      items: form.items?.trim() || '',
      waterGlasses: Number(form.waterGlasses) || 0,
      bpSystolic: form.bpSystolic ? Number(form.bpSystolic) : undefined,
      bpDiastolic: form.bpDiastolic ? Number(form.bpDiastolic) : undefined,
      glucose: form.glucose ? Number(form.glucose) : undefined,
      weight: form.weight ? Number(form.weight) : undefined,
      temperature: form.temperature ? Number(form.temperature) : undefined,
      spo2: form.spo2 ? Number(form.spo2) : undefined,
      activity: form.activity,
      customName:
        form.activity === 'other' ? form.customName?.trim() : undefined,
      durationMinutes: Number(form.durationMinutes) || 0,
      notes: form.notes?.trim() || undefined,
    })
    navigate(`/patients/${id}/history`)
  }

  return (
    <>
      <div className="page">
        <PageHeader
          title={`Edit ${entry.type}`}
          subtitle={patient.name}
          backTo={`/patients/${id}/history`}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fade-up">
          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
              required
            />
          </div>

          {entry.type === 'food' && (
            <>
              <ChipSelect
                label="Meal"
                options={MEALS}
                value={form.mealType}
                onChange={(v) => set('mealType', v)}
              />
              <div className="field">
                <label htmlFor="items">What did they eat?</label>
                <textarea
                  id="items"
                  value={form.items || ''}
                  onChange={(e) => set('items', e.target.value)}
                />
              </div>
              <Stepper
                label="Water glasses"
                value={form.waterGlasses || 0}
                onChange={(v) => set('waterGlasses', v)}
                min={0}
                max={20}
                suffix="glasses"
              />
            </>
          )}

          {entry.type === 'health' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="field">
                  <label htmlFor="sys">BP systolic</label>
                  <input
                    id="sys"
                    type="number"
                    value={form.bpSystolic ?? ''}
                    onChange={(e) => set('bpSystolic', e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="dia">BP diastolic</label>
                  <input
                    id="dia"
                    type="number"
                    value={form.bpDiastolic ?? ''}
                    onChange={(e) => set('bpDiastolic', e.target.value)}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="glucose">Blood glucose (mg/dL)</label>
                <input
                  id="glucose"
                  type="number"
                  value={form.glucose ?? ''}
                  onChange={(e) => set('glucose', e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="weight">Weight (kg)</label>
                <input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={form.weight ?? ''}
                  onChange={(e) => set('weight', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="field">
                  <label htmlFor="temp">Temp (°C)</label>
                  <input
                    id="temp"
                    type="number"
                    step="0.1"
                    value={form.temperature ?? ''}
                    onChange={(e) => set('temperature', e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="spo2">SpO₂ (%)</label>
                  <input
                    id="spo2"
                    type="number"
                    value={form.spo2 ?? ''}
                    onChange={(e) => set('spo2', e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {entry.type === 'exercise' && (
            <>
              <ChipSelect
                label="Activity"
                options={ACTIVITIES}
                value={form.activity}
                onChange={(v) => set('activity', v)}
              />
              {form.activity === 'other' && (
                <div className="field">
                  <label htmlFor="custom">Activity name</label>
                  <input
                    id="custom"
                    value={form.customName || ''}
                    onChange={(e) => set('customName', e.target.value)}
                    required
                  />
                </div>
              )}
              <Stepper
                label="Duration"
                value={form.durationMinutes || 15}
                onChange={(v) => set('durationMinutes', v)}
                min={5}
                max={300}
                step={5}
                suffix="min"
              />
            </>
          )}

          <div className="field">
            <label htmlFor="notes">Notes</label>
            <input
              id="notes"
              value={form.notes || ''}
              onChange={(e) => set('notes', e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-2">
            Save changes
          </button>
        </form>
      </div>
      <BottomNav />
    </>
  )
}
