'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useParams, notFound } from 'next/navigation'
import { useRegisterStore } from '@/lib/register-store'
import { stallSchema } from '@/lib/register-schemas'
import { submitRegistration } from '@/lib/register-submit'
import { RegisterFormLayout } from '@/components/register/RegisterFormLayout'
import { FormField } from '@/components/register/FormField'

const STALL_CONFIG: Record<string, { label: string; price: string; priceNote: string }> = {
  premium: {
    label: 'Premium Stall',
    price: '₹9,440',
    priceNote: '₹8,000 + 18% GST · Prime location with higher visibility',
  },
  powered: {
    label: 'Powered Stall',
    price: '₹7,670',
    priceNote: '₹6,500 + 18% GST · Includes electricity for demos & displays',
  },
  standard: {
    label: 'Standard Stall',
    price: '₹5,900',
    priceNote: '₹5,000 + 18% GST · Basic exhibition space with standard setup',
  },
}

export default function StallRegister() {
  const params = useParams()
  const type = params.type as string
  const config = STALL_CONFIG[type]

  const PASS = `stall-${type}`
  const { formData, errors, legalAccepted, submitting, submitted, setField, setErrors, clearErrors, setLegalAccepted, setSubmitting, setSubmitted, reset } = useRegisterStore()
  const data = useMemo(() => formData[PASS] || {}, [formData, PASS])

  useEffect(() => { reset() }, [reset])

  if (!config) {
    notFound()
  }

  const handleSubmit = useCallback(async () => {
    clearErrors()
    await submitRegistration({
      passType: PASS,
      data,
      schema: stallSchema,
      setErrors,
      setSubmitting,
      setSubmitted,
    })
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted, PASS])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  return (
    <RegisterFormLayout
      passType="Exhibition Stall"
      passLabel={config.label}
      price={config.price}
      priceNote={config.priceNote}
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
      formError={errors.form}
    >
      <FormField label="Company / Organisation Name" name="companyName" value={data.companyName || ''} onChange={set('companyName')} error={errors.companyName} placeholder="Your company or organisation name" />
      <FormField label="Contact Person Name" name="contactName" value={data.contactName || ''} onChange={set('contactName')} error={errors.contactName} placeholder="Name of the contact person" />
      <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="Contact email address" />
      <FormField label="Phone" name="phone" type="tel" value={data.phone || ''} onChange={set('phone')} error={errors.phone} placeholder="Contact phone number" />
      <FormField label="Aadhaar Number" name="aadhaar" type="tel" value={data.aadhaar || ''} onChange={set('aadhaar')} error={errors.aadhaar} placeholder="12-digit Aadhaar number" />
      <FormField label="CIN (Corporate Identification Number)" name="cin" value={data.cin || ''} onChange={set('cin')} error={errors.cin} placeholder="21-character CIN" />
      <FormField label="Product / Service Description" name="productDescription" type="textarea" value={data.productDescription || ''} onChange={set('productDescription')} error={errors.productDescription} placeholder="Describe what you will showcase at the exhibition..." />
    </RegisterFormLayout>
  )
}
