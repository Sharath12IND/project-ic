'use client'

import { useRef, useEffect, type ReactNode } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'motion/react'
import { ArrowLeft, ArrowRight, CheckCircle, Loader2 } from 'lucide-react'
import { LegalAgreement } from './LegalAgreement'

interface RegisterFormLayoutProps {
  passType: string
  passLabel: string
  price: string
  priceNote?: string
  children: ReactNode
  onSubmit: () => void | Promise<void>
  submitting: boolean
  submitted: boolean
  legalAccepted: boolean
  onLegalChange: (v: boolean) => void
  formError?: string
}

export function RegisterFormLayout({
  passType,
  passLabel,
  price,
  priceNote,
  children,
  onSubmit,
  submitting,
  submitted,
  legalAccepted,
  onLegalChange,
  formError,
}: RegisterFormLayoutProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 })
  const formRef = useRef<HTMLDivElement>(null)
  const formInView = useInView(formRef, { once: true, amount: 0.05 })

  // Scroll to top when submitted
  useEffect(() => {
    if (submitted) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [submitted])

  if (submitted) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
        {/* Gradient glow */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(82,39,255,0.2) 0%, transparent 70%)',
          }}
        />
        <motion.div
          className="relative z-10 max-w-md mx-auto text-center flex flex-col items-center gap-6 py-32"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <CheckCircle size={64} className="text-brand" />
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Registration Submitted!
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Your <strong className="text-brand">{passLabel}</strong> registration has been received.
            You&apos;ll receive a confirmation email shortly.
          </p>
          <p className="text-sm text-white/30">
            Payment integration coming soon. Your spot is reserved.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-brand text-white text-xs font-black tracking-widest uppercase px-8 py-4 hover:bg-brand/80 transition-colors group mt-4"
          >
            <ArrowLeft size={16} />
            Back to Passes
          </Link>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-surface">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative w-full bg-black pt-28 pb-16 md:pt-32 md:pb-20 px-6 md:px-12 overflow-hidden"
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(82,39,255,0.15) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/register"
              className="inline-flex items-center gap-2 text-white/40 text-xs font-bold tracking-widest uppercase hover:text-white/70 transition-colors mb-8"
            >
              <ArrowLeft size={14} />
              All Passes
            </Link>
          </motion.div>

          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="flex flex-col gap-2">
              <span className="text-brand text-xs font-black tracking-[0.2em] uppercase">
                {passType}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                {passLabel}
              </h1>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1">
              <span className="text-3xl md:text-4xl font-black text-brand">
                {price}
              </span>
              {priceNote && (
                <span className="text-xs text-white/40 font-medium">
                  {priceNote}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section ref={formRef} className="py-16 md:py-20 px-6 md:px-12">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={formInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void onSubmit()
            }}
            className="flex flex-col gap-8"
          >
            {/* Fields */}
            <div className="bg-white border border-gray-200 p-6 md:p-8 flex flex-col gap-5">
              <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-2">
                Registration Details
              </h3>
              {children}
            </div>

            {/* Legal */}
            <LegalAgreement
              accepted={legalAccepted}
              onAcceptChange={onLegalChange}
            />

            {formError && (
              <div className="bg-red-50 border border-red-200 p-4">
                <p className="text-sm font-medium text-red-700">{formError}</p>
              </div>
            )}

            {/* Submit */}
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
                  Complete Registration
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-400">
              All payments are non-refundable. Registration is non-transferable.
            </p>
          </form>
        </motion.div>
      </section>
    </main>
  )
}
