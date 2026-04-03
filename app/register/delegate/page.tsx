'use client'

import { useCallback } from 'react'
import { useRegisterStore } from '@/lib/register-store'
import { delegateSchema } from '@/lib/register-schemas'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const PASS = 'delegate'

export default function DelegateRegister() {
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted } = useRegisterStore()
  const data = formData[PASS] || {}

  const handleSubmit = useCallback(() => {
    clearErrors()
    const result = delegateSchema.safeParse(data)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as string
        if (!fieldErrors[key]) fieldErrors[key] = issue.message
      })
      setErrors(fieldErrors)
      return
    }
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setSubmitted(true) }, 1500)
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  return (
    <RegisterFormLayout
      passType="Delegate"
      passLabel="Delegate Pass"
      price="₹1,200"
      priceNote="Access to all sessions, panels, expo & networking"
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
    >
      <FormField label="Full Name" name="name" value={data.name || ''} onChange={set('name')} error={errors.name} placeholder="John Doe" />
      <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="you@example.com" />
      <FormField label="Phone" name="phone" type="tel" value={data.phone || ''} onChange={set('phone')} error={errors.phone} placeholder="+91 98765 43210" />
      <FormField label="Institution / Organisation" name="institution" value={data.institution || ''} onChange={set('institution')} error={errors.institution} placeholder="JNTU Anantapur" />
      <FormField label="Designation" name="designation" value={data.designation || ''} onChange={set('designation')} error={errors.designation} placeholder="Student / Faculty / Professional" />
    </RegisterFormLayout>
  )
}
