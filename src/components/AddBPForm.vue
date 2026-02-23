<template>
  <form @submit.prevent="submit" class="form" novalidate>
    <div>
      <label for="systolic">Sistolica (mmHg)</label>
      <input
        id="systolic"
        type="number"
        v-model.number="form.systolic"
        required
        :aria-invalid="!!errors.systolic"
      />
      <span v-if="errors.systolic" role="alert" class="error">{{ errors.systolic }}</span>
    </div>

    <div>
      <label for="diastolic">Diastolica (mmHg)</label>
      <input
        id="diastolic"
        type="number"
        v-model.number="form.diastolic"
        required
        :aria-invalid="!!errors.diastolic"
      />
      <span v-if="errors.diastolic" role="alert" class="error">{{ errors.diastolic }}</span>
    </div>

    <div>
      <label for="hr">Frequenza cardiaca (bpm)</label>
      <input id="hr" type="number" v-model.number="form.hr" />
    </div>

    <div>
      <label for="time">Data e ora</label>
      <input
        id="time"
        type="datetime-local"
        v-model="form.time"
        required
        :aria-invalid="!!errors.time"
      />
      <span v-if="errors.time" role="alert" class="error">{{ errors.time }}</span>
    </div>

    <button type="submit" :disabled="loading">Salva</button>
    <span v-if="submitError" role="alert" class="error">{{ submitError }}</span>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { usePatientsStore } from '@/stores/patients'

interface Props {
  patientId: string
}

const props = defineProps<Props>()
const emit = defineEmits(['saved'])

const store = usePatientsStore()
const loading = ref(false)
const submitError = ref<string | null>(null)

const form = reactive({
  systolic: null as number | null,
  diastolic: null as number | null,
  hr: null as number | null,
  time: '',
})

const errors = reactive<{ systolic?: string; diastolic?: string; time?: string }>({})

function validate() {
  errors.systolic = undefined
  errors.diastolic = undefined
  errors.time = undefined
  let ok = true
  if (!form.systolic || form.systolic <= 0) {
    errors.systolic = 'Valore sistolica richiesto e positivo'
    ok = false
  }
  if (!form.diastolic || form.diastolic <= 0) {
    errors.diastolic = 'Valore diastolica richiesto e positivo'
    ok = false
  }
  if (!form.time) {
    errors.time = 'Data/ora richiesta'
    ok = false
  }
  if (form.systolic && form.diastolic && form.systolic <= form.diastolic) {
    errors.systolic = 'Sistolica deve essere maggiore della diastolica'
    ok = false
  }
  return ok
}

async function submit() {
  submitError.value = null
  if (!validate()) return
  try {
    loading.value = true
    const timestamp = new Date(form.time).getTime()
    await store.addMeasurement(props.patientId, {
      systolic: form.systolic!,
      diastolic: form.diastolic!,
      hr: form.hr || undefined,
      timestamp,
    })
    emit('saved')
    // reset campi
    form.systolic = null
    form.diastolic = null
    form.hr = null
    form.time = ''
  } catch (e: any) {
    submitError.value = e?.message ?? 'Errore durante il salvataggio'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.form {
  display: grid;
  gap: 8px;
  margin-bottom: 24px;
}
.error {
  color: red;
  display: block;
  margin-top: 4px;
}
label {
  font-weight: 600;
}
input {
  padding: 4px;
  border-radius: 4px;
  border: 1px solid #ccc;
}
button {
  padding: 6px 12px;
  border-radius: 4px;
  border: none;
  background: #4caf50;
  color: white;
}
</style>
