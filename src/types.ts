export type Measurement = {
  id: string
  systolic: number
  diastolic: number
  hr?: number
  timestamp: number
}

export type Patient = {
  id: string
  name: string
  age?: number
  measurements: Measurement[]
}
