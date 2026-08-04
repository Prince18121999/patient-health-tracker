/** Simple clinical ranges for prototype color coding */

export function getBpStatus(systolic, diastolic) {
  const s = Number(systolic)
  const d = Number(diastolic)
  if (!s || !d) return null
  if (s >= 180 || d >= 120) return 'critical'
  if (s >= 140 || d >= 90) return 'high'
  if (s >= 130 || d >= 80) return 'elevated'
  if (s < 90 || d < 60) return 'low'
  return 'normal'
}

export function getGlucoseStatus(glucose) {
  const g = Number(glucose)
  if (!g) return null
  if (g >= 250) return 'critical'
  if (g >= 180) return 'high'
  if (g >= 140) return 'elevated'
  if (g < 70) return 'low'
  return 'normal'
}

export function getTempStatus(temperature) {
  const t = Number(temperature)
  if (!t) return null
  if (t >= 39.5) return 'critical'
  if (t >= 38) return 'high'
  if (t >= 37.5) return 'elevated'
  if (t < 36) return 'low'
  return 'normal'
}

export function getSpo2Status(spo2) {
  const s = Number(spo2)
  if (!s) return null
  if (s < 90) return 'critical'
  if (s < 95) return 'low'
  return 'normal'
}

export function getWeightStatus() {
  return null
}

export const STATUS_STYLES = {
  normal: {
    label: 'Normal',
    bg: 'bg-teal-100',
    text: 'text-teal-800',
    dot: 'bg-teal-500',
  },
  elevated: {
    label: 'Elevated',
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    dot: 'bg-amber-500',
  },
  high: {
    label: 'High',
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    dot: 'bg-orange-500',
  },
  low: {
    label: 'Low',
    bg: 'bg-sky-100',
    text: 'text-sky-800',
    dot: 'bg-sky-500',
  },
  critical: {
    label: 'Critical',
    bg: 'bg-rose-100',
    text: 'text-rose-800',
    dot: 'bg-rose-500',
  },
}
