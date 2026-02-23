<template>
  <main>
    <button @click="$router.back()">⬅ Torna</button>
    <div v-if="store.loading" role="status">Caricamento...</div>
    <div v-if="store.error" role="alert" class="error">{{ store.error }}</div>

    <section v-if="patient">
      <h1>{{ patient.name }}</h1>
      <p>Età: {{ patient.age ?? '—' }}</p>

      <section class="bp-summary" aria-live="polite">
        <div v-if="latest">
          <p>
            <strong>Ultima misura:</strong> {{ latest.systolic }}/{{ latest.diastolic }} mmHg —
            {{ new Date(latest.timestamp).toLocaleString() }} (hr: {{ latest.hr ?? '—' }})
          </p>
        </div>
        <p>Media sistolica: {{ avgSystolic }}</p>
        <p>Media diastolica: {{ avgDiastolic }}</p>
      </section>

      <h2>Aggiungi nuova misura</h2>
      <AddBPForm :patientId="patient.id" />

      <h3>Storico misure</h3>
      <ul>
        <li v-for="m in sortedMeasurements" :key="m.id">
          {{ new Date(m.timestamp).toLocaleString() }} — {{ m.systolic }}/{{ m.diastolic }} mmHg
          (hr: {{ m.hr ?? '—' }})
        </li>
      </ul>
    </section>
  </main>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePatientsStore } from '@/stores/patients'
import AddBPForm from '@/components/AddBPForm.vue'

const route = useRoute()
const id = String(route.params.id)
const store = usePatientsStore()

const patient = computed(() => store.patients.find((p) => p.id === id) ?? null)

onMounted(async () => {
  if (!patient.value) {
    try {
      await store.loadPatient(id)
    } catch (e) {}
  }
})

// Calculations for BP summary
const latest = computed(
  () => patient.value?.measurements.slice().sort((a, b) => b.timestamp - a.timestamp)[0] ?? null,
)
const avgSystolic = computed(() => {
  const m = patient.value?.measurements ?? []
  if (!m.length) return '—'
  return Math.round(m.reduce((a, b) => a + b.systolic, 0) / m.length)
})
const avgDiastolic = computed(() => {
  const m = patient.value?.measurements ?? []
  if (!m.length) return '—'
  return Math.round(m.reduce((a, b) => a + b.diastolic, 0) / m.length)
})

const sortedMeasurements = computed(() =>
  (patient.value?.measurements ?? []).slice().sort((a, b) => b.timestamp - a.timestamp),
)
</script>
