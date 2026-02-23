import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AddBPForm from '@/components/AddBPForm.vue'
import { usePatientsStore } from '@/stores/patients'

vi.mock('@/stores/patients', () => ({
  usePatientsStore: vi.fn(),
}))

describe('AddBPForm.vue', () => {
  let storeMock: any

  beforeEach(() => {
    storeMock = {
      addMeasurement: vi.fn().mockResolvedValue({}),
    }
    ;(usePatientsStore as any).mockReturnValue(storeMock)
  })

  it('rende il form', () => {
    const wrapper = mount(AddBPForm, { props: { patientId: 'p1' } })
    expect(wrapper.find('form').exists()).toBe(true)
  })

  it('valida i campi e mostra errori se mancanti', async () => {
    const wrapper = mount(AddBPForm, { props: { patientId: 'p1' } })
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.html()).toContain('Valore sistolica richiesto')
  })

  it('chiama store.addMeasurement se i dati sono validi', async () => {
    const wrapper = mount(AddBPForm, { props: { patientId: 'p1' } })
    await wrapper.find('#systolic').setValue('120')
    await wrapper.find('#diastolic').setValue('80')
    await wrapper.find('#hr').setValue('70')
    await wrapper.find('#time').setValue('2025-11-04T10:00')
    await wrapper.find('form').trigger('submit.prevent')
    await wrapper.find('form').trigger('submit.prevent')
    expect(storeMock.addMeasurement).toHaveBeenCalled()
  })
})
