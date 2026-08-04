import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import ChipSelect from '../components/ChipSelect'
import Stepper from '../components/Stepper'
import BottomNav from '../components/BottomNav'
import { todayISO } from '../utils/format'

const ACTIVITIES = [
  { value: 'walking', label: 'Walking' },
  { value: 'running', label: 'Running' },
  { value: 'yoga', label: 'Yoga' },
  { value: 'cycling', label: 'Cycling' },
  { value: 'strength', label: 'Strength' },
  { value: 'other', label: 'Other' },
]

export default function ExerciseLog() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPatient, addEntry } = usePatients()
  const patient = getPatient(id)

  const [date, setDate] = useState(todayISO())
  const [activity, setActivity] = useState('walking')
  const [customName, setCustomName] = useState('')
  const [durationMinutes, setDurationMinutes] = useState(15)
  const [notes, setNotes] = useState('')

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

  function handleSubmit(e) {
    e.preventDefault()
    addEntry({
      patientId: id,
      date,
      type: 'exercise',
      activity,
      customName: activity === 'other' ? customName.trim() : undefined,
      durationMinutes: Number(durationMinutes) || 0,
      notes: notes.trim() || undefined,
    })
    navigate(`/patients/${id}/history`)
  }

  return (
    <>
      <div className="page">
        <PageHeader
          title="Exercise"
          subtitle={patient.name}
          backTo={`/patients/${id}`}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fade-up">
          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <ChipSelect
            label="Activity"
            options={ACTIVITIES}
            value={activity}
            onChange={setActivity}
          />

          {activity === 'other' && (
            <div className="field">
              <label htmlFor="custom">Activity name</label>
              <input
                id="custom"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Swimming"
                required
              />
            </div>
          )}

          <Stepper
            label="Duration"
            value={durationMinutes}
            onChange={setDurationMinutes}
            min={5}
            max={300}
            step={5}
            suffix="min"
          />

          <div className="field">
            <label htmlFor="notes">Notes</label>
            <input
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-2">
            Save exercise
          </button>
        </form>
      </div>
      <BottomNav />
    </>
  )
}
