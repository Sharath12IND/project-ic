'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const PARTICIPANTS = [
  { title: 'Student Startups', desc: 'College and university-level student founders with innovative ideas ready to be taken forward.' },
  { title: 'Early-Stage Startups', desc: 'Teams at Idea, Prototype, or MVP stage looking for mentorship and ecosystem support.' },
  { title: 'First-Time Founders', desc: 'First-generation entrepreneurs with the drive and vision to build something meaningful.' },
  { title: 'Rural Innovators', desc: 'Rural and semi-urban entrepreneurs bridging the gap between grassroots problems and scalable solutions.' },
  { title: 'Tech-Driven Teams', desc: 'Technology-driven and innovation-led teams working across Deep Tech, AI, and emerging domains.' },
]

const FOCUS_AREAS = [
  'Deep Tech, AI, Data & Enterprise Solutions',
  'Defence, Aerospace, Drones & Strategic Technologies',
  'Climate Tech & Sustainability',
  'HealthTech, AgriTech & Social Innovation',
  'Smart Infrastructure & GovTech',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' as const }
  },
}

export function PitchFloorEligibility() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.1 })

  return (
    <section className="relative z-10 bg-surface py-24 px-6 md:px-12 w-full text-black border-y border-gray-200">
      <div ref={contentRef} className="max-w-[93%] mx-auto flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col items-start gap-4 max-w-3xl">
          <motion.div
            className="inline-flex items-center gap-3 origin-left"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Who Can Participate</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tighter text-black"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Open & <br />Inclusive
          </motion.h2>
          
          <motion.p 
            className="text-gray-500 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            There is no restriction on prior funding, provided the team demonstrates seriousness and intent to execute.
          </motion.p>
        </div>

        {/* Participant Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {PARTICIPANTS.map((item, i) => (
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
                 <p className="text-gray-500 leading-relaxed text-sm group-hover:text-white/80 transition-colors duration-500">
                   {item.desc}
                 </p>
              </div>
            </motion.div>
          ))}

          {/* Focus Areas Card — fills last slot */}
          <motion.div 
            variants={itemVariants}
            className="border-b border-r border-gray-200 p-10 flex flex-col gap-6 bg-brand/5"
          >
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Focus Areas</span>
            <ul className="flex flex-col gap-3">
              {FOCUS_AREAS.map((area, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
                  <span className="text-brand mt-1 shrink-0">▸</span>
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
