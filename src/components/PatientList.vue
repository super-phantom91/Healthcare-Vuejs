<template>
  <main>
    <h1>Lista Pazienti</h1>
    <div v-if="store.loading" role="status" aria-live="polite">Caricamento...</div>
    <div v-if="store.error" class="error" role="alert">{{ store.error }}</div>

    <ul aria-label="Elenco pazienti" class="patient-list">
      <li v-for="p in store.patients" :key="p.id">
        <PatientCard :patient="p" />
      </li>
    </ul>
  </main>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { usePatientsStore } from '@/stores/patients'
import PatientCard from './PatientCard.vue'

const store = usePatientsStore()

onMounted(async () => {
  if (store.patients.length === 0) await store.load()
})
</script>

<style scoped>
.patient-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 12px;
}
.error {
  color: red;
}
</style>
