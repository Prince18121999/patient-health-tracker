import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PatientProvider } from './context/PatientContext'
import Dashboard from './pages/Dashboard'
import AddPatient from './pages/AddPatient'
import PatientDetails from './pages/PatientDetails'
import FoodLog from './pages/FoodLog'
import HealthLog from './pages/HealthLog'
import ExerciseLog from './pages/ExerciseLog'
import History from './pages/History'
import EditEntry from './pages/EditEntry'

export default function App() {
  return (
    <PatientProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients/new" element={<AddPatient />} />
            <Route path="/patients/:id" element={<PatientDetails />} />
            <Route path="/patients/:id/food" element={<FoodLog />} />
            <Route path="/patients/:id/health" element={<HealthLog />} />
            <Route path="/patients/:id/exercise" element={<ExerciseLog />} />
            <Route path="/patients/:id/history" element={<History />} />
            <Route
              path="/patients/:id/entries/:entryId/edit"
              element={<EditEntry />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </PatientProvider>
  )
}
