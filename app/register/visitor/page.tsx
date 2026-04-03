'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useRegisterStore } from '@/lib/register-store'
import { visitorSchema } from '@/lib/register-schemas'
import { submitRegistration } from '@/lib/register-submit'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const PASS = 'visitor'

export default function VisitorRegister() {
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted, reset } = useRegisterStore()
  const data = useMemo(() => formData[PASS] || {}, [formData])

  useEffect(() => { reset() }, [reset])

  const handleSubmit = useCallback(async () => {
    clearErrors()
    await submitRegistration({
      passType: PASS,
      data,
      schema: visitorSchema,
      setErrors,
      setSubmitting,
      setSubmitted,
    })
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  return (
    <RegisterFormLayout
      passType="Visitor"
      passLabel="Visitor Pass"
      price="₹800"
      priceNote="Access to expo and selected sessions"
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
      formError={errors.form}
    >
      <FormField label="Full Name" name="name" value={data.name || ''} onChange={set('name')} error={errors.name} placeholder="Your full name" />
      <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="Your email address" />
      <FormField label="Phone" name="phone" type="tel" value={data.phone || ''} onChange={set('phone')} error={errors.phone} placeholder="Your phone number" />
      <FormField label="Aadhaar Number" name="aadhaar" type="tel" value={data.aadhaar || ''} onChange={set('aadhaar')} error={errors.aadhaar} placeholder="12-digit Aadhaar number" />
      <FormField label="Organisation (Optional)" name="organisation" value={data.organisation || ''} onChange={set('organisation')} error={errors.organisation} placeholder="Company or institution (if applicable)" required={false} />
    </RegisterFormLayout>
  )
}
