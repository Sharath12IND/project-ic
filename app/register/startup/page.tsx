'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useRegisterStore } from '@/lib/register-store'
import { startupSchema } from '@/lib/register-schemas'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const PASS = 'startup'

export default function StartupRegister() {
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted, reset } = useRegisterStore()
  const data = useMemo(() => formData[PASS] || {}, [formData])

  useEffect(() => { reset() }, [reset])

  const handleSubmit = useCallback(() => {
    clearErrors()
    const result = startupSchema.safeParse(data)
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
      passType="Startup"
      passLabel="Startup Pass"
      price="₹1,200"
      priceNote="Per person · Includes pitch opportunity · Startup Expo selection (top 20)"
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
    >
      <FormField label="Full Name" name="name" value={data.name || ''} onChange={set('name')} error={errors.name} placeholder="Your full name" />
      <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="Your email address" />
      <FormField label="Phone" name="phone" type="tel" value={data.phone || ''} onChange={set('phone')} error={errors.phone} placeholder="Your phone number" />
      <FormField label="Startup / Company Name" name="startupName" value={data.startupName || ''} onChange={set('startupName')} error={errors.startupName} placeholder="Name of your startup or company" />
      <FormField label="Your Designation" name="designation" value={data.designation || ''} onChange={set('designation')} error={errors.designation} placeholder="Your role in the startup" />
      <FormField label="Pitch Summary" name="pitchSummary" type="textarea" value={data.pitchSummary || ''} onChange={set('pitchSummary')} error={errors.pitchSummary} placeholder="Briefly describe your startup and what you will pitch..." />
    </RegisterFormLayout>
  )
}
