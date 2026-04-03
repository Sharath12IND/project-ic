'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useRegisterStore } from '@/lib/register-store'
import { hackathonSchema } from '@/lib/register-schemas'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const PASS = 'hackathon'

const YEAR_OPTIONS = [
  { label: '1st Year', value: '1' },
  { label: '2nd Year', value: '2' },
  { label: '3rd Year', value: '3' },
  { label: '4th Year', value: '4' },
  { label: 'PG / Research', value: 'pg' },
]

const TEAM_SIZE_OPTIONS = [
  { label: '2 Members', value: '2' },
  { label: '3 Members', value: '3' },
  { label: '4 Members', value: '4' },
]

export default function HackathonRegister() {
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted, reset } = useRegisterStore()
  const data = useMemo(() => formData[PASS] || {}, [formData])

  useEffect(() => { reset() }, [reset])

  const handleSubmit = useCallback(() => {
    clearErrors()
    const result = hackathonSchema.safeParse(data)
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
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  return (
    <RegisterFormLayout
      passType="Hackathon"
      passLabel="Hackathon Participant"
      price="₹1,000"
      priceNote="Per person · Team size 2–4 · Each member registers separately"
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
    >
      <FormField label="Full Name" name="name" value={data.name || ''} onChange={set('name')} error={errors.name} placeholder="Your full name" />
      <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="Your email address" />
      <FormField label="Phone" name="phone" type="tel" value={data.phone || ''} onChange={set('phone')} error={errors.phone} placeholder="Your phone number" />
      <FormField label="Institution / College" name="institution" value={data.institution || ''} onChange={set('institution')} error={errors.institution} placeholder="Your institution or college" />
      <FormField label="Year of Study" name="year" type="select" value={data.year || ''} onChange={set('year')} error={errors.year} options={YEAR_OPTIONS} />
      <FormField label="Team Name" name="teamName" value={data.teamName || ''} onChange={set('teamName')} error={errors.teamName} placeholder="Your team name" />
      <FormField label="Team Size" name="teamSize" type="select" value={data.teamSize || ''} onChange={set('teamSize')} error={errors.teamSize} options={TEAM_SIZE_OPTIONS} />
    </RegisterFormLayout>
  )
}
