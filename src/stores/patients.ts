import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as api from '@/api/mockService'
import type { Patient, Measurement } from '@/types'

const STORAGE_KEY = 'vital-measurements'

export const usePatientsStore = defineStore('patients', () => {
  const patients = ref<Patient[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const data = await api.fetchPatients()
      // Unify measure saved locally
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      patients.value = data.map((p) => ({
        ...p,
        measurements: [...p.measurements, ...(saved[p.id] ?? [])],
      }))
    } catch (err: any) {
      error.value = err?.message ?? 'Errore caricamento pazienti'
    } finally {
      loading.value = false
    }
  }

  async function loadPatient(id: string) {
    loading.value = true
    error.value = null
    try {
      const existing = patients.value.find((x) => x.id === id)
      if (existing) return existing

      const remote = await api.fetchPatientById(id)
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      const extra = saved[id] ?? []
      const merged = { ...remote, measurements: [...remote.measurements, ...extra] }
      patients.value.push(merged)
      return merged
    } catch (err: any) {
      error.value = err?.message ?? 'Errore caricamento paziente'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function addMeasurement(patientId: string, m: Omit<Measurement, 'id'>) {
    const newM: Measurement = { id: `m-${Date.now()}`, ...m }
    const patient = patients.value.find((x) => x.id === patientId)
    if (!patient) throw new Error('Paziente non trovato')

    // Add measure in memory
    patient.measurements.push(newM)

    // Save only the  measure for this patient in localStorage
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    if (!Array.isArray(saved[patientId])) saved[patientId] = []
    saved[patientId].push(newM)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))

    return newM
  }

  return { patients, loading, error, load, loadPatient, addMeasurement }
})
