const MOCK_PATIENTS: any[] = [
  {
    id: 'p1',
    name: 'Mario Rossi',
    age: 68,
    measurements: [
      {
        id: 'm1',
        systolic: 130,
        diastolic: 85,
        hr: 72,
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
      },
      {
        id: 'm2',
        systolic: 140,
        diastolic: 90,
        hr: 75,
        timestamp: Date.now() - 1000 * 60 * 60 * 24,
      },
    ],
  },
  {
    id: 'p2',
    name: 'Giulia Bianchi',
    age: 57,
    measurements: [
      {
        id: 'm3',
        systolic: 120,
        diastolic: 78,
        hr: 68,
        timestamp: Date.now() - 1000 * 60 * 60 * 48,
      },
    ],
  },
]

export async function fetchPatients() {
  // simulate latency
  await new Promise((r) => setTimeout(r, 200))
  return JSON.parse(JSON.stringify(MOCK_PATIENTS))
}

export async function fetchPatientById(id: string) {
  await new Promise((r) => setTimeout(r, 150))
  const p = MOCK_PATIENTS.find((x) => x.id === id)
  if (!p) throw new Error('Patient not found')
  return JSON.parse(JSON.stringify(p))
}

export async function saveMeasurement(patientId: string, measurement: any) {
  await new Promise((r) => setTimeout(r, 150))
  const p = MOCK_PATIENTS.find((x) => x.id === patientId)
  if (!p) throw new Error('Patient not found')
  const m = { ...measurement, id: `m${Math.random().toString(36).slice(2, 9)}` }
  p.measurements.push(m)
  return JSON.parse(JSON.stringify(m))
}
