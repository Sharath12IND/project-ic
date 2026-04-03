'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'motion/react'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  {
    question: 'I am part of a hackathon team. Do all members need to register and pay separately?',
    answer:
      'Yes. Each team member must register individually and pay ₹1,000 separately. Group payments or shared registrations are not allowed. All members can mention the same team name during registration.',
  },
  {
    question: 'Can I register under multiple categories (e.g., Hackathon + Delegate)?',
    answer:
      'Currently, each registration is for a single category. If you wish to participate in multiple events, you will need to register separately for each. Contact the organising team for any specific queries.',
  },
  {
    question: 'Is the registration fee refundable if I cannot attend?',
    answer:
      'No. All registration fees are strictly non-refundable under any circumstances, including non-attendance, partial participation, or event changes. Please ensure your availability before registering.',
  },
  {
    question: 'What documents do I need to carry on the event day?',
    answer:
      'You must carry a valid government-issued ID proof (Aadhar, Passport, College ID, etc.) along with your official event pass (digital or physical). Entry will be denied without valid verification.',
  },
  {
    question: 'How does the Startup Expo selection work? Is it guaranteed with the Startup Pass?',
    answer:
      'The Startup Pass gives you a pitch opportunity. The Startup Expo is a curated platform limited to 20 selected startups. Selection is based on innovation, clarity, and readiness. A separate application and approval process is required.',
  },
]

export function RegisterFAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-black py-20 md:py-24 px-6 md:px-12">
      <div ref={ref} className="max-w-3xl mx-auto">
        <motion.div
          className="flex flex-col gap-2 mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-brand text-xs font-black tracking-[0.2em] uppercase">
            Have Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="flex flex-col">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <motion.div
                key={i}
                className="border-b border-white/10"
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-start justify-between gap-4 py-6 text-left group hover:cursor-pointer"
                >
                  <span
                    className={`text-sm md:text-base font-bold leading-relaxed transition-colors duration-300 ${
                      isOpen ? 'text-brand' : 'text-white/80 group-hover:text-white'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span className="shrink-0 mt-1">
                    {isOpen ? (
                      <Minus size={16} className="text-brand" />
                    ) : (
                      <Plus size={16} className="text-white/40 group-hover:text-white/70 transition-colors" />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-white/50 leading-relaxed pb-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
