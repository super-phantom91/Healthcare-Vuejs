<template>
  <article class="card" :data-test="'patient-card'">
    <h2>{{ patient.name }}</h2>
    <p>Age: {{ patient.age ?? '—' }}</p>
    <p>
      last pression measurement: <strong>{{ lastBP }}</strong>
    </p>
    <router-link
      :to="{ name: 'PatientDetail', params: { id: patient.id } }"
      class="details-link"
      aria-label="Open patient detail"
      >Detail</router-link
    >
  </article>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { Patient } from '@/types'

const props = defineProps<{ patient: Patient }>()

const lastBP = computed(() => {
  const m = [...props.patient.measurements].sort((a, b) => b.timestamp - a.timestamp)[0]
  return m ? `${m.systolic}/${m.diastolic} mmHg` : 'No measure'
})
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 8px;
}
.details-link {
  display: inline-block;
  margin-top: 8px;
}
</style>
