const STORAGE_KEY = 'patient-tracker:v1'

const EMPTY_STATE = {
  patients: [],
  entries: [],
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY_STATE }
    const parsed = JSON.parse(raw)
    return {
      patients: Array.isArray(parsed.patients) ? parsed.patients : [],
      entries: Array.isArray(parsed.entries) ? parsed.entries : [],
    }
  } catch {
    return { ...EMPTY_STATE }
  }
}

export function saveState(state) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      patients: state.patients ?? [],
      entries: state.entries ?? [],
    }),
  )
}

export function createId() {
  return crypto.randomUUID()
}
