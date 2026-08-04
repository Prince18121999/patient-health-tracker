# Patient Health Tracker

A mobile-first prototype for caregivers and clinicians to track patient food intake, health readings, and exercise — all offline via LocalStorage.

## Features

- **Patient profiles** — name, age, gender, phone, medical notes
- **Food logs** — meal type chips, items, water glass stepper
- **Health readings** — BP, glucose, weight, temperature, SpO₂ with color-coded status
- **Exercise logs** — activity chips and duration stepper
- **History** — date-grouped entries with edit/delete
- **Offline-first** — data persists in LocalStorage (`patient-tracker:v1`)

## Stack

- React (Vite) + JSX
- React Router DOM
- Tailwind CSS v4
- LocalStorage (no backend)

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Screenshots

| Screen | Preview |
|--------|---------|
| Dashboard | ![Dashboard](screenshots/01-dashboard.png) |
| Add Patient | ![Add Patient](screenshots/02-add-patient.png) |
| Patient Details | ![Patient Details](screenshots/03-patient-details.png) |
| Food Log | ![Food Log](screenshots/04-food-log.png) |
| Health Readings | ![Health Log](screenshots/05-health-log.png) |
| Exercise Log | ![Exercise Log](screenshots/06-exercise-log.png) |
| History | ![History](screenshots/07-history.png) |
| Edit Entry | ![Edit Entry](screenshots/08-edit-entry.png) |
| Empty Dashboard | ![Empty Dashboard](screenshots/09-dashboard-empty.png) |

## Project layout

```
src/
├── components/   # BottomNav, cards, forms, badges
├── pages/        # Dashboard, patient & log screens
├── context/      # PatientContext (CRUD)
├── hooks/        # useLocalStorage
└── utils/        # storage, health indicators, format
screenshots/      # UI captures of every screen
```
