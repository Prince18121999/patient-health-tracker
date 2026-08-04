import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import ChipSelect from '../components/ChipSelect'
import Stepper from '../components/Stepper'
import BottomNav from '../components/BottomNav'
import { todayISO } from '../utils/format'

const MEALS = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' },
]

export default function FoodLog() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPatient, addEntry } = usePatients()
  const patient = getPatient(id)

  const [date, setDate] = useState(todayISO())
  const [mealType, setMealType] = useState('breakfast')
  const [items, setItems] = useState('')
  const [waterGlasses, setWaterGlasses] = useState(0)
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
      type: 'food',
      mealType,
      items: items.trim(),
      waterGlasses: Number(waterGlasses) || 0,
      notes: notes.trim() || undefined,
    })
    navigate(`/patients/${id}/history`)
  }

  return (
    <>
      <div className="page">
        <PageHeader
          title="Food log"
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
            label="Meal"
            options={MEALS}
            value={mealType}
            onChange={setMealType}
          />

          <div className="field">
            <label htmlFor="items">What did they eat?</label>
            <textarea
              id="items"
              value={items}
              onChange={(e) => setItems(e.target.value)}
              placeholder="e.g. Oatmeal, banana, tea"
            />
          </div>

          <Stepper
            label="Water glasses"
            value={waterGlasses}
            onChange={setWaterGlasses}
            min={0}
            max={20}
            suffix="glasses"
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
            Save food log
          </button>
        </form>
      </div>
      <BottomNav />
    </>
  )
}
