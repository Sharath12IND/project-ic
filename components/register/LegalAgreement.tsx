'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const POLICY_SECTIONS = [
  {
    title: '1. Terms & Conditions',
    content: `Innovators Conclave 2026 is an academic, innovation-driven, and ecosystem-oriented platform. The Event does not guarantee employment, funding, incubation, or investment. Any such outcomes are subject to independent evaluation by third-party ecosystem partners.

Participants must provide accurate information, register under the appropriate category, and comply with all eligibility criteria. The Organizer reserves the right to reject registrations or disqualify participants at any stage.

By registering, participants confirm they have read and understood all policies, voluntarily agree to all conditions, and accept all rules as legally binding.

Entry is subject to valid registration, official event pass, and government-issued ID proof. The Organizer may deny entry without refund if verification fails.

Participants shall maintain professional behaviour, respect all individuals, and follow organizer instructions. Harassment, disruptive behaviour, or misuse of facilities may result in immediate removal, disqualification, or permanent ban.

The Organizer reserves the right to modify schedule, change speakers, adjust format, or shift venue. Such changes shall not entitle participants to any refund. Participation is at the participant's own risk.`,
  },
  {
    title: '2. Registration & Payment Policy',
    content: `All registrations are strictly individual-based. One registration = one person. Group registrations are not permitted.

Fee Structure: Delegate ₹1,200 | Hackathon ₹1,000 | Startup Pitch ₹1,200 | School ₹500 | Visitor ₹800 | Media Complimentary.

Hackathon teams: Min 2, Max 4 members. Each must register and pay ₹1,000 separately. Startup teams: ₹1,200 per individual, same company name can be used.

Payment must be made through official channels. Registration is confirmed only after successful payment. All registrations are strictly non-transferable. All payments are strictly non-refundable.`,
  },
  {
    title: '3. Cancellation & Refund Policy',
    content: `All payments made are final and non-refundable. No cancellation requests will be accepted. No refund under any circumstances including non-attendance, partial participation, or event changes. In case of force majeure, the event may be rescheduled without refund liability.`,
  },
  {
    title: '4. Privacy Policy',
    content: `The Event collects name, email, phone number, and institution/company details for registration, communication, and event coordination purposes. Reasonable security measures are implemented. Data will not be sold or misused. By registering, participants consent to data collection and usage.`,
  },
  {
    title: '5. Intellectual Property Policy',
    content: `Participants retain full ownership of their ideas, innovations, and projects. The Organizer does not claim IP rights and is not responsible for disputes. Participants must ensure originality and avoid plagiarism.`,
  },
  {
    title: '6. Media Consent Policy',
    content: `The event will be photographed and videographed. Participants consent to recording, publication, and usage of content for promotion, marketing, and documentation. No compensation shall be provided for media usage.`,
  },
]

export function LegalAgreement({
  accepted,
  onAcceptChange,
}: {
  accepted: boolean
  onAcceptChange: (v: boolean) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Trap scroll inside the legal content — prevent page scroll
  useEffect(() => {
    const el = scrollRef.current
    if (!el || !expanded) return

    const handleWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = el
      const atTop = scrollTop <= 0 && e.deltaY < 0
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && e.deltaY > 0

      // Only prevent default when NOT at boundaries, or always prevent and manually scroll
      if (!atTop && !atBottom) {
        e.preventDefault()
        e.stopPropagation()
        el.scrollTop += e.deltaY
      } else if (atTop && e.deltaY < 0) {
        // At top scrolling up — block
        e.preventDefault()
        e.stopPropagation()
      } else if (atBottom && e.deltaY > 0) {
        // At bottom scrolling down — block
        e.preventDefault()
        e.stopPropagation()
      }
    }

    const handleTouch = (e: TouchEvent) => {
      // Allow touch scroll inside but prevent propagation
      e.stopPropagation()
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    el.addEventListener('touchmove', handleTouch, { passive: false })
    return () => {
      el.removeEventListener('wheel', handleWheel)
      el.removeEventListener('touchmove', handleTouch)
    }
  }, [expanded])

  return (
    <div className="border border-gray-200 bg-white">
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-6 py-4 text-left group hover:bg-gray-50 transition-colors"
      >
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-bold tracking-widest uppercase text-brand">
            Legal & Policy Framework
          </span>
          <span className="text-sm text-gray-500">
            Comprehensive terms, registration policy, refund policy, privacy & more
          </span>
        </div>
        {expanded ? (
          <ChevronUp size={18} className="text-gray-400 shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-gray-400 shrink-0" />
        )}
      </button>

      {/* Expandable Content */}
      {expanded && (
        <div
          ref={scrollRef}
          className="border-t border-gray-100 px-6 py-5 max-h-[50vh] space-y-6 overflow-y-auto"
          style={{ overscrollBehavior: 'contain' }}
        >
          {POLICY_SECTIONS.map((section, i) => (
            <div key={i}>
              <h4 className="text-sm font-bold text-black mb-2">
                {section.title}
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </div>
          ))}

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs font-bold text-black">
              Non-compliance may result in immediate disqualification without refund.
            </p>
          </div>
        </div>
      )}

      {/* Checkbox */}
      <div className="border-t border-gray-200 px-6 py-4 bg-gray-50/50">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => onAcceptChange(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded-sm border-gray-300 text-brand focus:ring-brand/30 cursor-pointer accent-brand"
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            By registering for Innovators Conclave 2026, I confirm that I have{' '}
            <strong className="text-black">read and understood all policies</strong>,{' '}
            <strong className="text-black">agree to all terms</strong>, and{' '}
            <strong className="text-black">accept full responsibility for compliance</strong>.
            All registrations are non-transferable and all payments are non-refundable.
          </span>
        </label>
      </div>
    </div>
  )
}
