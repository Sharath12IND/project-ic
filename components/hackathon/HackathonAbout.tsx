'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const OPPORTUNITIES = [
  {
    title: 'Seed Funding',
    desc: 'For selected high-potential student startup ideas to scale their entrepreneurial journey.'
  },
  {
    title: 'Incubation Support',
    desc: 'Exclusive access to incubation facilities at T-Works via EtherWing Aerospace.'
  },
  {
    title: 'Internships',
    desc: 'Direct internship pipeline with partnering companies and industry leaders.'
  },
  {
    title: 'Placement Drive',
    desc: 'Exclusive placement drive access for outstanding performing participants.'
  },
  {
    title: 'Certification',
    desc: 'A formal participation certificate recognizing the efforts of all eligible attendees.'
  },
  {
    title: '36-Hour Marathon',
    desc: 'Intensive 36-hour onsite event forcing rapid prototyping, backed by 50+ mentors across 5 critical domains.'
  }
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

export function HackathonAbout() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.1 })

  return (
    <section id="about-hackathon" className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
      <div ref={contentRef} className="max-w-[93%] mx-auto flex flex-col">
        
        {/* Header — matches WhyAttend exactly */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
              The Platform
            </span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            From Concept To Prototype
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Targeted at student technologists, developers, and early-stage innovators. A 36-hour onsite event dedicated to addressing real-world challenges through deep innovation and cross-disciplinary collaboration.
          </motion.p>
        </div>

        {/* Grid — matches WhyAttend grid exactly */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {OPPORTUNITIES.map((opt, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="bg-white border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500 cursor-pointer"
            >
              <span className="text-4xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold text-black group-hover:text-white transition-colors duration-500">{opt.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                  {opt.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  )
}
