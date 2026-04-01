'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const CLARIFICATIONS = [
  'Seed funding is not guaranteed to all participants',
  'Funding is extended only to selected startups',
  'Amount and structure depend on startup stage, execution capability, and mentor recommendations',
  'Funding is milestone-based, subject to due diligence, and aligned with incubation support',
]

const INCUBATION_PARTNERS = [
  'BITS Pilani Hyderabad TBI',
  'Ratan Tata Innovation Hub',
  'A-Hub',
  'Select top private incubation and acceleration centres across India',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8 } 
  }
}

export function PitchFloorFunding() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 w-full bg-black text-white border-t border-white/10 relative z-20 overflow-hidden">
      
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl aspect-square flex items-center justify-center opacity-[0.05] pointer-events-none select-none">
         <motion.svg 
            viewBox="0 0 100 100" 
            className="w-[120%] h-[120%] origin-center"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
         >
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 6" />
         </motion.svg>
      </div>

      <div className="max-w-[93%] mx-auto flex flex-col items-center">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 relative z-10">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Seed Funding</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-5xl md:text-7xl font-black tracking-tighter mt-2 text-white"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Up to ₹1.2 <br /> 
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-500 to-white">CRORES</span>
          </motion.h2>
          <motion.p
            className="text-white/50 text-lg md:text-xl max-w-2xl leading-relaxed mt-2 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            High-potential startups emerging from The Pitch Floor may be enabled with seed funding support, based on structured evaluation.
          </motion.p>
        </div>

        {/* Two-column layout */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 mt-16 w-full max-w-5xl relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Clarifications */}
          <motion.div 
            variants={itemVariants}
            className="relative bg-linear-to-b from-white/5 to-transparent border border-white/10 py-10 px-8 flex flex-col gap-6 group transition-all duration-500 hover:border-brand/50"
          >
            <span className="text-sm font-black tracking-[0.2em] uppercase text-brand">Important Clarifications</span>
            <ul className="flex flex-col gap-4">
              {CLARIFICATIONS.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70 text-sm leading-relaxed">
                  <span className="text-brand mt-0.5 shrink-0 text-xs">●</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Incubation Partners */}
          <motion.div 
            variants={itemVariants}
            className="relative bg-linear-to-b from-white/5 to-transparent border border-white/10 py-10 px-8 flex flex-col gap-6 group transition-all duration-500 hover:border-brand/50"
          >
            <span className="text-sm font-black tracking-[0.2em] uppercase text-brand">Incubation Network</span>
            <p className="text-white/50 text-sm leading-relaxed">
              Selected startups may be recommended for incubation and acceleration support through a network of reputed national ecosystems.
            </p>
            <ul className="flex flex-col gap-3">
              {INCUBATION_PARTNERS.map((partner, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 text-sm font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                  {partner}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="text-white/30 text-xs text-center mt-12 max-w-3xl leading-relaxed relative z-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Disclaimer: Participation in The Pitch Floor does not guarantee funding, incubation, or investment. Any startup support, including seed funding up to ₹1.2 Crores, is subject to evaluation, selection, and due diligence by independent ecosystem partners.
        </motion.p>

      </div>
    </section>
  )
}
