import { create } from 'zustand'

interface RegisterState {
  // Form data (keyed by pass type)
  formData: Record<string, Record<string, string>>
  errors: Record<string, string>
  legalAccepted: boolean
  submitting: boolean
  submitted: boolean

  // Actions
  setField: (passType: string, field: string, value: string) => void
  setErrors: (errors: Record<string, string>) => void
  clearErrors: () => void
  setLegalAccepted: (v: boolean) => void
  setSubmitting: (v: boolean) => void
  setSubmitted: (v: boolean) => void
  reset: () => void
}

export const useRegisterStore = create<RegisterState>((set) => ({
  formData: {},
  errors: {},
  legalAccepted: false,
  submitting: false,
  submitted: false,

  setField: (passType, field, value) =>
    set((state) => ({
      formData: {
        ...state.formData,
        [passType]: { ...state.formData[passType], [field]: value },
      },
    })),

  setErrors: (errors) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  setLegalAccepted: (v) => set({ legalAccepted: v }),
  setSubmitting: (v) => set({ submitting: v }),
  setSubmitted: (v) => set({ submitted: v }),

  reset: () =>
    set({
      formData: {},
      errors: {},
      legalAccepted: false,
      submitting: false,
      submitted: false,
    }),
}))
