'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useRegisterStore } from '@/lib/register-store'
import { schoolSchema } from '@/lib/register-schemas'
import { submitRegistration } from '@/lib/register-submit'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const PASS = 'school'

const CLASS_OPTIONS = [
  { label: 'Class 6', value: '6' },
  { label: 'Class 7', value: '7' },
  { label: 'Class 8', value: '8' },
  { label: 'Class 9', value: '9' },
  { label: 'Class 10', value: '10' },
]

export default function SchoolRegister() {
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted, reset } = useRegisterStore()
  const data = useMemo(() => formData[PASS] || {}, [formData])

  useEffect(() => { reset() }, [reset])

  const handleSubmit = useCallback(async () => {
    clearErrors()
    await submitRegistration({
      passType: PASS,
      data,
      schema: schoolSchema,
      setErrors,
      setSubmitting,
      setSubmitted,
    })
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  return (
    <RegisterFormLayout
      passType="School"
      passLabel="School Student Pass"
      price="₹500"
      priceNote="Classes 6–10 · Includes certificate of participation"
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
      formError={errors.form}
    >
      <FormField label="Student Name" name="studentName" value={data.studentName || ''} onChange={set('studentName')} error={errors.studentName} placeholder="Student's full name" />
      <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="Email address" />
      <FormField label="Parent / Guardian Phone" name="parentPhone" type="tel" value={data.parentPhone || ''} onChange={set('parentPhone')} error={errors.parentPhone} placeholder="Parent or guardian phone number" />
      <FormField label="Aadhaar Number" name="aadhaar" type="tel" value={data.aadhaar || ''} onChange={set('aadhaar')} error={errors.aadhaar} placeholder="12-digit Aadhaar number" />
      <FormField label="School Name" name="schoolName" value={data.schoolName || ''} onChange={set('schoolName')} error={errors.schoolName} placeholder="Name of your school" />
      <FormField label="Class" name="studentClass" type="select" value={data.studentClass || ''} onChange={set('studentClass')} error={errors.studentClass} options={CLASS_OPTIONS} />
      <FormField label="City" name="city" value={data.city || ''} onChange={set('city')} error={errors.city} placeholder="Your city" />
    </RegisterFormLayout>
  )
}
