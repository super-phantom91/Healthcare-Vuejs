import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import PatientDetail from '@/components/PatientDetail.vue'
import { createTestingPinia } from '@pinia/testing'

vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { id: 'p1' } }),
}))

describe('PatientDetail.vue', () => {
  it('mostra dettagli paziente', async () => {
    const wrapper = mount(PatientDetail, {
      global: {
        plugins: [
          createTestingPinia({
            initialState: {
              patients: {
                patients: [{ id: 'p1', name: 'Anna Verdi', measurements: [] }],
              },
            },
          }),
        ],
      },
    })

    await flushPromises()
    expect(wrapper.text()).toContain('Anna Verdi')
  })
})
