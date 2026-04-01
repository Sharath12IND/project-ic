'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const BENEFITS = [
  { title: 'Dedicated Stall', desc: 'One dedicated exhibition stall with space to display products, prototypes, or demos.' },
  { title: 'Industry Leaders', desc: 'Direct interaction with industry leaders, corporate innovators, and decision-makers.' },
  { title: 'Incubators & Accelerators', desc: 'Face-to-face connections with top incubators and acceleration program leaders.' },
  { title: 'Mentors & Enablers', desc: 'Access to mentors and ecosystem enablers who can guide your next growth steps.' },
  { title: 'Official Certificate', desc: 'Official Startup Expo participation certificate recognizing your selection.' },
]

const RULES = [
  'Only selected startups will be allotted stalls.',
  'Stall sharing between startups is not permitted.',
  'Startups must bring their own demo materials and branding.',
  'Loud audio, aggressive promotion, or sales activity is not allowed.',
  'Professional conduct must be maintained at all times.',
  'Organizer decisions regarding stall allocation and management are final.',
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

export function StartupExpoBenefits() {
  const benefitsRef = useRef<HTMLDivElement>(null)
  const rulesRef = useRef<HTMLDivElement>(null)
  const benefitsInView = useInView(benefitsRef, { once: true, amount: 0.1 })
  const rulesInView = useInView(rulesRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* Benefits Section — Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
        <div ref={benefitsRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={benefitsInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Selected Startups</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={benefitsInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              What You Receive
            </motion.h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={benefitsInView ? "visible" : "hidden"}
          >
            {BENEFITS.map((item, i) => (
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

            {/* Clarification Card */}
            <motion.div 
              variants={itemVariants}
              className="border-b border-r border-gray-200 p-10 flex flex-col gap-6 bg-brand/5"
            >
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Important Note</span>
              <div className="flex flex-col gap-3">
                <p className="text-gray-600 text-sm leading-relaxed">
                  Startup Expo and The Pitch Floor are two distinct programs. Separate registration is required for each.
                </p>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Participation in the Startup Expo does not guarantee funding, incubation, or selection for The Pitch Floor.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Rules Section — Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-white text-black relative z-10 border-b border-gray-200">
        <div ref={rulesRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={rulesInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Guidelines</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={rulesInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Rules & Conduct
            </motion.h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={rulesInView ? "visible" : "hidden"}
          >
            {RULES.map((rule, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-surface border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-4xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500 font-medium">
                  {rule}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
