'use client'

import { useCallback, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'
import { useRegisterStore } from '@/lib/register-store'
import { sponsorSchema } from '@/lib/register-schemas'
import { submitRegistration } from '@/lib/register-submit'
import { FormField } from '@/components/register/FormField'
import { LegalAgreement } from '@/components/register/LegalAgreement'

const PASS = 'sponsor'

const SPONSORSHIP_OPTIONS = [
  { label: 'Platinum', value: 'platinum' },
  { label: 'Gold', value: 'gold' },
  { label: 'Silver', value: 'silver' },
]

const BANKS = [
  {
    accountHolder: 'ETHERWING AEROSPACE PRIVATE LIMITED',
    accountNumber: '10173339825',
    ifsc: 'IDFB0080154',
    swift: 'IDFBINBBMUM',
    bank: 'IDFC FIRST',
    branch: 'Malleswaram Branch',
    gst: '29AAHCE9976B1Z6',
  },
  {
    accountHolder: 'MENTISERA EDTECH PRIVATE LIMITED',
    accountNumber: '10222108985',
    ifsc: 'IDFB0080184',
    swift: 'IDFBINBBMUM',
    bank: 'IDFC FIRST',
    branch: 'Jeevan Bima Nagar Branch',
    gst: null,
  },
]

export default function SponsorRegister() {
  const {
    formData,
    errors,
    legalAccepted,
    submitting,
    submitted,
    setField,
    setErrors,
    clearErrors,
    setLegalAccepted,
    setSubmitting,
    setSubmitted,
    reset,
  } = useRegisterStore()

  const data = useMemo(() => formData[PASS] || {}, [formData])

  useEffect(() => {
    reset()
  }, [reset])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const params = new URLSearchParams(window.location.search)
    const tier = params.get('tier')
    if (!tier) return

    const normalized = tier.toLowerCase()
    const isValid = SPONSORSHIP_OPTIONS.some((option) => option.value === normalized)
    if (!isValid) return

    if (!data.sponsorshipType) {
      setField(PASS, 'sponsorshipType', normalized)
    }
  }, [data.sponsorshipType, setField])

  const handleSubmit = useCallback(async () => {
    clearErrors()
    await submitRegistration({
      passType: PASS,
      data,
      schema: sponsorSchema,
      setErrors,
      setSubmitting,
      setSubmitted,
    })
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted])

  const set = (field: string) => (value: string) => setField(PASS, field, value)

  if (submitted) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center px-6">
        <div className="max-w-xl text-center space-y-5">
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">Sponsor Registration Submitted</h1>
          <p className="text-white/70 text-lg">
            Thank you for sharing your sponsorship details and bank transfer reference. Our partnerships team will verify and contact you.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-brand text-white text-xs font-black tracking-widest uppercase px-8 py-4 hover:bg-brand/80 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Passes
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-surface">
      <section className="relative w-full bg-black pt-28 pb-16 md:pt-32 md:pb-20 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(82,39,255,0.15) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 text-white/40 text-xs font-bold tracking-widest uppercase hover:text-white/70 transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            All Passes
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-brand text-xs font-black tracking-[0.2em] uppercase">Sponsorship</span>
              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Sponsor Registration</h1>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1">
              <span className="text-3xl md:text-4xl font-black text-brand">Offline Bank Transfer</span>
              <span className="text-xs text-white/40 font-medium">Submit transfer details below for confirmation</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
          <aside className="bg-white border border-gray-200 p-6 md:p-8 flex flex-col gap-5 xl:sticky xl:top-28">
            <h2 className="text-xl md:text-2xl font-black text-black tracking-tight">Transfer To Either Account</h2>
            <p className="text-sm text-gray-500">Use one of the following accounts for sponsorship payment and submit the transaction details in the form.</p>

            <div className="grid grid-cols-1 gap-5">
              {BANKS.map((bank, index) => (
                <div key={bank.accountNumber} className="border border-gray-200 p-5 bg-surface">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-black tracking-widest uppercase text-brand">Account {index + 1}</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-700">
                    <p><span className="font-semibold text-black">Company:</span> {bank.accountHolder}</p>
                    <p><span className="font-semibold text-black">Account No:</span> {bank.accountNumber}</p>
                    <p><span className="font-semibold text-black">IFSC:</span> {bank.ifsc}</p>
                    <p><span className="font-semibold text-black">SWIFT:</span> {bank.swift}</p>
                    <p><span className="font-semibold text-black">Bank:</span> {bank.bank}</p>
                    <p><span className="font-semibold text-black">Branch:</span> {bank.branch}</p>
                    {bank.gst && <p><span className="font-semibold text-black">GST:</span> {bank.gst}</p>}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              void handleSubmit()
            }}
            className="flex flex-col gap-8"
          >
            <div className="bg-white border border-gray-200 p-6 md:p-8 flex flex-col gap-5">
              <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-2">Sponsor Details</h3>

              <FormField label="Company Name" name="companyName" value={data.companyName || ''} onChange={set('companyName')} error={errors.companyName} placeholder="Your company name" />
              <FormField label="Contact Person Name" name="contactName" value={data.contactName || ''} onChange={set('contactName')} error={errors.contactName} placeholder="Primary point of contact" />
              <FormField label="Email" name="email" type="email" value={data.email || ''} onChange={set('email')} error={errors.email} placeholder="Official email" />
              <FormField label="Phone" name="phone" type="tel" value={data.phone || ''} onChange={set('phone')} error={errors.phone} placeholder="Contact phone number" />
              <FormField label="Sponsorship Category" name="sponsorshipType" type="select" value={data.sponsorshipType || ''} onChange={set('sponsorshipType')} error={errors.sponsorshipType} options={SPONSORSHIP_OPTIONS} />
              <FormField label="Transferred Amount (INR)" name="amount" value={data.amount || ''} onChange={set('amount')} error={errors.amount} placeholder="Example: 500000" />
              <FormField label="Transaction ID / UTR" name="transactionId" value={data.transactionId || ''} onChange={set('transactionId')} error={errors.transactionId} placeholder="Bank transfer reference" />
              <FormField label="Transfer Date" name="transferDate" type="text" value={data.transferDate || ''} onChange={set('transferDate')} error={errors.transferDate} placeholder="YYYY-MM-DD" />
              <FormField label="Sponsor GST Number (Optional)" name="gstNumber" value={data.gstNumber || ''} onChange={set('gstNumber')} error={errors.gstNumber} placeholder="Company GST number" required={false} />
              <FormField label="Notes (Optional)" name="notes" type="textarea" value={data.notes || ''} onChange={set('notes')} error={errors.notes} placeholder="Any additional sponsorship context" required={false} />
            </div>

            <LegalAgreement accepted={legalAccepted} onAcceptChange={setLegalAccepted} />

            {errors.form && (
              <div className="bg-red-50 border border-red-200 p-4">
                <p className="text-sm font-medium text-red-700">{errors.form}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={!legalAccepted || submitting}
              className="w-full inline-flex items-center justify-center gap-3 bg-brand text-white text-sm font-black tracking-widest uppercase px-8 py-5 hover:bg-brand/80 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 group"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Submit Sponsor Registration
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
