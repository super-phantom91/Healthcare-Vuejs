import { setActivePinia, createPinia } from 'pinia'
import { usePatientsStore } from '@/stores/patients'
import { describe, it, expect, beforeEach } from 'vitest'

describe('patients store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('aggiunge una nuova misura e la salva nel localStorage', async () => {
    const store = usePatientsStore()
    store.patients = [{ id: 'p1', name: 'Test', measurements: [] }]
    await store.addMeasurement('p1', { systolic: 120, diastolic: 80, timestamp: 1 })
    const saved = JSON.parse(localStorage.getItem('vital-measurements') || '{}')
    expect(saved['p1']).toBeTruthy()
    expect(saved['p1'][0].systolic).toBe(120)
  })
})
