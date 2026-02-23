import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PatientList from '@/components/PatientList.vue'
import { createTestingPinia } from '@pinia/testing'

describe('PatientList.vue', () => {
  it('mostra i pazienti', async () => {
    const wrapper = mount(PatientList, {
      global: {
        plugins: [
          createTestingPinia({
            initialState: {
              patients: { patients: [{ id: 'p1', name: 'Mario Rossi', measurements: [] }] },
            },
          }),
        ],
      },
    })
    expect(wrapper.text()).toContain('Mario Rossi')
  })
})
