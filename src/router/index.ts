import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import PatientList from '@/components/PatientList.vue'
import PatientDetail from '@/components/PatientDetail.vue'

const routes = [
  { path: '/', name: 'Home', component: PatientList },
  { path: '/patient/:id', name: 'PatientDetail', component: PatientDetail, props: true },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
