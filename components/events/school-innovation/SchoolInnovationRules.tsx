'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const RULES = [
  'Students must participate only through their respective schools.',
  'Students must be accompanied by a teacher or school representative.',
  'Only safe and non-hazardous materials are allowed.',
  'Each student or team may present only one idea or model.',
  'No pre-recorded videos or commercial displays are allowed.',
  'Students must maintain discipline and follow instructions given by volunteers and organizers.',
  'Any form of misconduct or unsafe behaviour may lead to disqualification.',
  'Jury decisions are final and binding.',
]

const WHY_PARTICIPATE = [
  'Develop confidence in speaking and explaining ideas',
  'Learn creative problem-solving',
  'Gain exposure to a large academic and innovation platform',
  'Receive recognition and certificates',
  'Experience learning beyond textbooks',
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

export function SchoolInnovationRules() {
  const rulesRef = useRef<HTMLDivElement>(null)
  const whyRef = useRef<HTMLDivElement>(null)
  const rulesInView = useInView(rulesRef, { once: true, amount: 0.1 })
  const whyInView = useInView(whyRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* Rules Section — Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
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
              Rules & Safety
            </motion.h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={rulesInView ? "visible" : "hidden"}
          >
            {RULES.map((rule, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-white border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500 cursor-pointer"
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

      {/* Why Participate — Also Light (white bg) */}
      <section className="relative z-10 bg-white py-24 px-6 md:px-12 w-full text-black border-b border-gray-200">
        <div ref={whyRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-start gap-4 max-w-3xl">
            <motion.div
              className="inline-flex items-center gap-3 origin-left"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={whyInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Why Participate</span>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tighter text-black"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={whyInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Learning Beyond <br />Textbooks
            </motion.h2>
            
            <motion.p 
              className="text-gray-500 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={whyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              This program is educational and non-commercial, designed for learning and encouragement — not an examination or selection test. Participation is intended to inspire students, not to create pressure.
            </motion.p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={whyInView ? "visible" : "hidden"}
          >
            {WHY_PARTICIPATE.map((reason, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-surface border-b border-r border-gray-200 p-10 flex flex-col gap-8 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-5xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-gray-600 leading-relaxed text-sm font-medium group-hover:text-white/80 transition-colors duration-500">{reason}</p>
              </motion.div>
            ))}

            {/* Note Card */}
            <motion.div 
              variants={itemVariants}
              className="border-b border-r border-gray-200 p-10 flex flex-col gap-6 bg-brand/5"
            >
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Important Note</span>
              <p className="text-gray-500 text-sm leading-relaxed">
                Students must register through their school only. Each school must nominate a Teacher Coordinator. Schools are requested to ensure student details are submitted correctly.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
