'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useRegisterStore } from '@/lib/register-store'
import { mediaSchema } from '@/lib/register-schemas'
import { submitRegistration } from '@/lib/register-submit'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const PASS = 'media'

export default function MediaRegister() {
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted, reset } = useRegisterStore()
  const data = useMemo(() => formData[PASS] || {}, [formData])

  useEffect(() => { reset() }, [reset])

  const handleSubmit = useCallback(async () => {
    clearErrors()
    await submitRegistration({
      passType: PASS,
      data,
      schema: mediaSchema,
      setErrors,
      setSubmitting,
      setSubmitted,
    })
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  return (
    <RegisterFormLayout
      passType="Media"
      passLabel="Media Pass"
      price="Complimentary"
      priceNote="Subject to verification · For media professionals only"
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
      <FormField label="Media Outlet / Publication" name="outletName" value={data.outletName || ''} onChange={set('outletName')} error={errors.outletName} placeholder="Name of your media outlet" />
      <FormField label="Designation" name="designation" value={data.designation || ''} onChange={set('designation')} error={errors.designation} placeholder="Your designation" />
      <FormField label="Press Card Number (Optional)" name="pressCardNumber" value={data.pressCardNumber || ''} onChange={set('pressCardNumber')} error={errors.pressCardNumber} placeholder="Press card number (if available)" required={false} />
    </RegisterFormLayout>
  )
}
