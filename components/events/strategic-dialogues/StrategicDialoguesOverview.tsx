'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const OVERVIEW_ITEMS = [
  { title: 'Nation-Building', desc: 'Innovation as an instrument of governance, policy, and national development — not just a startup buzzword.' },
  { title: 'Strategic Security', desc: 'Defence, aerospace, and strategic technologies shaping India\'s sovereign future beyond borders.' },
  { title: 'System-Building', desc: 'Moving beyond startup motivation to long-term thinking, leadership ethics, and institutional building.' },
  { title: 'Ecosystem Reality', desc: 'The honest truth about incubation, funding, and selection — clarity over hype.' },
  { title: 'Tech & Governance', desc: 'Balancing innovation with civil liberties at the intersection of technology, law, and public administration.' },
  { title: 'Enterprise Innovation', desc: 'How global enterprises build, govern, and sustain innovation at institutional scale.' },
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

export function StrategicDialoguesOverview() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.1 })

  return (
    <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
      <div ref={contentRef} className="max-w-[93%] mx-auto flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
              The Format
            </span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Beyond Panels
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Not panel discussions for optics. These are structured strategic dialogues designed to produce actionable insight for students, entrepreneurs, and policymakers.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {OVERVIEW_ITEMS.map((item, i) => (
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
  )
}
