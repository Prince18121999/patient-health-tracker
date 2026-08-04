import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePatients } from '../context/PatientContext'
import PageHeader from '../components/PageHeader'
import BottomNav from '../components/BottomNav'
import { todayISO } from '../utils/format'

export default function HealthLog() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPatient, addEntry } = usePatients()
  const patient = getPatient(id)

  const [date, setDate] = useState(todayISO())
  const [bpSystolic, setBpSystolic] = useState('')
  const [bpDiastolic, setBpDiastolic] = useState('')
  const [glucose, setGlucose] = useState('')
  const [weight, setWeight] = useState('')
  const [temperature, setTemperature] = useState('')
  const [spo2, setSpo2] = useState('')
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

  const hasReading =
    bpSystolic || bpDiastolic || glucose || weight || temperature || spo2

  function handleSubmit(e) {
    e.preventDefault()
    if (!hasReading) return
    addEntry({
      patientId: id,
      date,
      type: 'health',
      bpSystolic: bpSystolic ? Number(bpSystolic) : undefined,
      bpDiastolic: bpDiastolic ? Number(bpDiastolic) : undefined,
      glucose: glucose ? Number(glucose) : undefined,
      weight: weight ? Number(weight) : undefined,
      temperature: temperature ? Number(temperature) : undefined,
      spo2: spo2 ? Number(spo2) : undefined,
      notes: notes.trim() || undefined,
    })
    navigate(`/patients/${id}/history`)
  }

  return (
    <>
      <div className="page">
        <PageHeader
          title="Health readings"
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

          <div className="grid grid-cols-2 gap-3">
            <div className="field">
              <label htmlFor="sys">BP systolic</label>
              <input
                id="sys"
                type="number"
                inputMode="numeric"
                min="50"
                max="300"
                value={bpSystolic}
                onChange={(e) => setBpSystolic(e.target.value)}
                placeholder="120"
              />
            </div>
            <div className="field">
              <label htmlFor="dia">BP diastolic</label>
              <input
                id="dia"
                type="number"
                inputMode="numeric"
                min="30"
                max="200"
                value={bpDiastolic}
                onChange={(e) => setBpDiastolic(e.target.value)}
                placeholder="80"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="glucose">Blood glucose (mg/dL)</label>
            <input
              id="glucose"
              type="number"
              inputMode="decimal"
              min="20"
              max="600"
              value={glucose}
              onChange={(e) => setGlucose(e.target.value)}
              placeholder="e.g. 95"
            />
          </div>

          <div className="field">
            <label htmlFor="weight">Weight (kg)</label>
            <input
              id="weight"
              type="number"
              inputMode="decimal"
              min="1"
              max="500"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 68.5"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="field">
              <label htmlFor="temp">Temp (°C)</label>
              <input
                id="temp"
                type="number"
                inputMode="decimal"
                min="30"
                max="45"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                placeholder="36.6"
              />
            </div>
            <div className="field">
              <label htmlFor="spo2">SpO₂ (%)</label>
              <input
                id="spo2"
                type="number"
                inputMode="numeric"
                min="50"
                max="100"
                value={spo2}
                onChange={(e) => setSpo2(e.target.value)}
                placeholder="98"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="notes">Notes</label>
            <input
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block mt-2"
            disabled={!hasReading}
          >
            Save readings
          </button>
        </form>
      </div>
      <BottomNav />
    </>
  )
}
