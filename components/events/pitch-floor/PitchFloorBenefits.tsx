'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const EVERY_STARTUP = [
  { title: '30-Minute Session', desc: 'Structured pitching and mentorship with direct interaction with credible ecosystem experts.' },
  { title: 'Honest Feedback', desc: 'Constructive, actionable feedback from mentors who understand your domain and stage.' },
  { title: 'Certification', desc: 'Official certificate of participation recognizing your engagement with the platform.' },
  { title: 'Ecosystem Access', desc: 'Eligibility for post-event ecosystem opportunities including introductions and referrals.' },
]

const SELECTED_STARTUPS = [
  { title: 'Seed Funding', desc: 'Enablement up to ₹1.2 Crores based on evaluation and readiness.' },
  { title: 'Incubation Offers', desc: 'Incubation or pre-incubation offers from reputed national centres.' },
  { title: 'Mentorship Programs', desc: 'Structured mentorship programs with post-event follow-ups and guidance.' },
  { title: 'Industry Pilots', desc: 'Industry pilot discussions and long-term ecosystem association opportunities.' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5 }
  },
}

export function PitchFloorBenefits() {
  const everyRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<HTMLDivElement>(null)
  const everyInView = useInView(everyRef, { once: true, amount: 0.1 })
  const selectedInView = useInView(selectedRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* Every Startup Section — Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
        <div ref={everyRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={everyInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">For Every Startup</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={everyInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              What You Receive
            </motion.h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={everyInView ? "visible" : "hidden"}
          >
            {EVERY_STARTUP.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-white border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-4xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-bold text-black group-hover:text-white transition-colors duration-500">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Selected Startups Section — Also Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-white text-black relative z-10 border-b border-gray-200">
        <div ref={selectedRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={selectedInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">For Selected Startups</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={selectedInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Beyond The Stage
            </motion.h2>
            <motion.p
              className="text-gray-500 text-lg md:text-xl max-w-2xl leading-relaxed mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={selectedInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              Support extends beyond the on-ground event — continuity and long-term value, not just stage visibility.
            </motion.p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={selectedInView ? "visible" : "hidden"}
          >
            {SELECTED_STARTUPS.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-white border-b border-r border-gray-200 p-10 flex flex-col gap-8 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-5xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                   <h3 className="text-2xl font-bold text-black group-hover:text-white tracking-tight transition-colors duration-500">{item.title}</h3>
                   <p className="text-gray-500 leading-relaxed text-sm group-hover:text-white/80 transition-colors duration-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
