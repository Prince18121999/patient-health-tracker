import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'screenshots')
const base = 'http://localhost:5173'

const patientId = '11111111-1111-1111-1111-111111111111'
const entryHealthId = '22222222-2222-2222-2222-222222222222'
const entryFoodId = '33333333-3333-3333-3333-333333333333'
const entryExerciseId = '44444444-4444-4444-4444-444444444444'

const seed = {
  patients: [
    {
      id: patientId,
      name: 'Priya Sharma',
      age: 42,
      gender: 'female',
      phone: '98765 43210',
      medicalNotes: 'Type 2 diabetes · mild hypertension',
      createdAt: '2026-08-01T10:00:00.000Z',
    },
    {
      id: '55555555-5555-5555-5555-555555555555',
      name: 'Arjun Mehta',
      age: 67,
      gender: 'male',
      phone: '91234 56789',
      medicalNotes: 'Post-cardiac rehab',
      createdAt: '2026-08-02T10:00:00.000Z',
    },
  ],
  entries: [
    {
      id: entryFoodId,
      patientId,
      date: '2026-08-04',
      type: 'food',
      mealType: 'breakfast',
      items: 'Oatmeal, banana, green tea',
      waterGlasses: 2,
      notes: 'Ate well',
      createdAt: '2026-08-04T08:00:00.000Z',
    },
    {
      id: entryHealthId,
      patientId,
      date: '2026-08-04',
      type: 'health',
      bpSystolic: 128,
      bpDiastolic: 82,
      glucose: 142,
      weight: 68.5,
      temperature: 36.7,
      spo2: 98,
      createdAt: '2026-08-04T09:00:00.000Z',
    },
    {
      id: entryExerciseId,
      patientId,
      date: '2026-08-03',
      type: 'exercise',
      activity: 'walking',
      durationMinutes: 30,
      notes: 'Park loop',
      createdAt: '2026-08-03T18:00:00.000Z',
    },
  ],
}

async function shot(page, name) {
  const file = path.join(outDir, `${name}.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log('saved', name)
}

async function main() {
  await mkdir(outDir, { recursive: true })

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  })
  const page = await context.newPage()

  await page.goto(base, { waitUntil: 'networkidle' })
  await page.evaluate((data) => {
    localStorage.setItem('patient-tracker:v1', JSON.stringify(data))
  }, seed)
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(400)

  await shot(page, '01-dashboard')

  await page.goto(`${base}/patients/new`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '02-add-patient')

  await page.goto(`${base}/patients/${patientId}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '03-patient-details')

  await page.goto(`${base}/patients/${patientId}/food`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '04-food-log')

  await page.goto(`${base}/patients/${patientId}/health`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '05-health-log')

  await page.goto(`${base}/patients/${patientId}/exercise`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '06-exercise-log')

  await page.goto(`${base}/patients/${patientId}/history`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '07-history')

  await page.goto(
    `${base}/patients/${patientId}/entries/${entryHealthId}/edit`,
    { waitUntil: 'networkidle' },
  )
  await page.waitForTimeout(300)
  await shot(page, '08-edit-entry')

  // Empty dashboard state
  await page.evaluate(() => {
    localStorage.setItem(
      'patient-tracker:v1',
      JSON.stringify({ patients: [], entries: [] }),
    )
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await shot(page, '09-dashboard-empty')

  await browser.close()
  console.log('Done →', outDir)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
