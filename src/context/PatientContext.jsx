import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { createId } from '../utils/storage'

const PatientContext = createContext(null)

export function PatientProvider({ children }) {
  const [state, setState] = useLocalStorage()

  const api = useMemo(() => {
    function addPatient(data) {
      const patient = {
        id: createId(),
        name: data.name.trim(),
        age: Number(data.age) || 0,
        gender: data.gender,
        phone: data.phone?.trim() || '',
        medicalNotes: data.medicalNotes?.trim() || '',
        createdAt: new Date().toISOString(),
      }
      setState((prev) => ({
        ...prev,
        patients: [patient, ...prev.patients],
      }))
      return patient
    }

    function updatePatient(id, data) {
      setState((prev) => ({
        ...prev,
        patients: prev.patients.map((p) =>
          p.id === id
            ? {
                ...p,
                name: data.name.trim(),
                age: Number(data.age) || 0,
                gender: data.gender,
                phone: data.phone?.trim() || '',
                medicalNotes: data.medicalNotes?.trim() || '',
              }
            : p,
        ),
      }))
    }

    function deletePatient(id) {
      setState((prev) => ({
        patients: prev.patients.filter((p) => p.id !== id),
        entries: prev.entries.filter((e) => e.patientId !== id),
      }))
    }

    function getPatient(id) {
      return state.patients.find((p) => p.id === id) ?? null
    }

    function getEntriesForPatient(patientId) {
      return state.entries
        .filter((e) => e.patientId === patientId)
        .sort((a, b) => {
          if (a.date !== b.date) return b.date.localeCompare(a.date)
          return (b.createdAt || '').localeCompare(a.createdAt || '')
        })
    }

    function addEntry(data) {
      const entry = {
        ...data,
        id: createId(),
        createdAt: new Date().toISOString(),
      }
      setState((prev) => ({
        ...prev,
        entries: [entry, ...prev.entries],
      }))
      return entry
    }

    function updateEntry(id, data) {
      setState((prev) => ({
        ...prev,
        entries: prev.entries.map((e) =>
          e.id === id ? { ...e, ...data, id: e.id, createdAt: e.createdAt } : e,
        ),
      }))
    }

    function deleteEntry(id) {
      setState((prev) => ({
        ...prev,
        entries: prev.entries.filter((e) => e.id !== id),
      }))
    }

    function getEntry(id) {
      return state.entries.find((e) => e.id === id) ?? null
    }

    return {
      patients: state.patients,
      entries: state.entries,
      addPatient,
      updatePatient,
      deletePatient,
      getPatient,
      getEntriesForPatient,
      addEntry,
      updateEntry,
      deleteEntry,
      getEntry,
    }
  }, [state, setState])

  return (
    <PatientContext.Provider value={api}>{children}</PatientContext.Provider>
  )
}

export function usePatients() {
  const ctx = useContext(PatientContext)
  if (!ctx) {
    throw new Error('usePatients must be used within PatientProvider')
  }
  return ctx
}
