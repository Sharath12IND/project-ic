'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const VALUE_ITEMS = [
  'Understanding governance and policy execution beyond theory',
  'Exposure to careers and innovation pathways in strategic sectors',
  'Realistic understanding of entrepreneurship and system-building',
  'Clarity on ecosystem realities — incubation, funding, and selection',
  'Awareness of ethical and legal dimensions of technology',
  'Understanding how innovation works inside large corporations',
  'Guidance on building industry-relevant skills',
  'Preparation for leadership roles and non-traditional career paths',
]

const WHY_IMPORTANT = [
  { title: 'Practitioners, Not Commentators', desc: 'Every panelist has built, governed, or scaled something. No generic keynotes — only people who have done the work.' },
  { title: 'Student-Relevant', desc: 'Sessions are designed for students and early entrepreneurs, not industry insiders talking to each other.' },
  { title: 'Actionable Insight', desc: 'Each dialogue produces takeaways — frameworks, contacts, and clarity — not just inspiration.' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5 }
  },
}

export function StrategicDialoguesValue() {
  const valueRef = useRef<HTMLDivElement>(null)
  const whyRef = useRef<HTMLDivElement>(null)
  const valueInView = useInView(valueRef, { once: true, amount: 0.1 })
  const whyInView = useInView(whyRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* Value Section — Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
        <div ref={valueRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={valueInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">What You Gain</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={valueInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Value to Attendees
            </motion.h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={valueInView ? "visible" : "hidden"}
          >
            {VALUE_ITEMS.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-white border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-4xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500 font-medium">
                  {item}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why This Matters — Dark accent */}
      <section className="bg-black text-white py-24 px-6 md:px-12 w-full relative z-10">
        <div ref={whyRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-start gap-4 max-w-3xl">
            <motion.div
              className="inline-flex items-center gap-3 origin-left"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={whyInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Why This Matters</span>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={whyInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Not Panels <br /> for Optics
            </motion.h2>
            
            <motion.p 
              className="text-white/60 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={whyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              These strategic dialogues bring corporate realism, policy depth, and ecosystem truth into a student-focused platform — making IC2026 attractive to CXOs, senior government officials, and genuine ecosystem builders.
            </motion.p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-white/10 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={whyInView ? "visible" : "hidden"}
          >
            {WHY_IMPORTANT.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="border-b border-r border-white/10 p-10 flex flex-col gap-8 group hover:bg-white/5 transition-colors duration-300"
              >
                <span className="text-5xl font-black text-white/10 group-hover:text-brand transition-colors duration-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                  <p className="text-white/50 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
