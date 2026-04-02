'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const EVOLUTION = [
  {
    last: 'BITS Pilani, Hyderabad',
    now: 'Anantapur — Rayalaseema',
    title: 'From Metro to Mission',
    desc: 'Hyderabad already has its startup ecosystem. Anantapur doesn\'t — yet. IC 2026 isn\'t chasing an audience, it\'s building one where innovation is needed most. Moving from a well-connected campus to the heart of Rayalaseema is a deliberate choice to extend the innovation pipeline to Tier-2 India.',
  },
  {
    last: '30+ Speakers',
    now: '60+ Speakers & Mentors',
    title: 'Deeper Expertise, Not Just More Names',
    desc: 'IC 2025 brought credible voices like Dr. George Pullen and Joginder Tanikella. IC 2026 expands the roster with dedicated mentorship tracks — speakers don\'t just talk, they sit with founders for 30-minute structured sessions through The Pitch Floor.',
  },
  {
    last: '₹10 Lakhs Seed Grants',
    now: 'Up to ₹1.2 Crores Seed Funding',
    title: '120× the Capital Commitment',
    desc: 'Last year, top 3 hackathon teams shared ₹10 Lakhs. This year, The Pitch Floor connects serious startups with potential seed funding up to ₹1.2 Crores through incubation partners like BITS TBI, Ratan Tata Innovation Hub, and A-Hub — milestone-based, not prize money.',
  },
  {
    last: 'College Focused',
    now: 'Classes 6–10 Included',
    title: 'Innovation Starts Earlier',
    desc: 'IC 2025 was entirely college-driven. IC 2026 introduces the School Innovation Expo — giving students from Class 6 to Class 10 a protected, encouraging national platform. The best founders don\'t start in college — they start thinking in school.',
  },
  {
    last: '100+ General Booths',
    now: '100+ Exhibition Stalls + 20 Curated Expo Slots',
    title: 'Massive Scale, Elite Access',
    desc: 'We’ve maintained our 100+ stall exhibition for broad visibility, but introduced a high-stakes "Startup Expo" limited to just 20 elite teams. These 20 are handpicked by a committee for innovation depth and demo readiness, ensuring the "Top 20" get undivided attention from investors and mentors.',
  },
  {
    last: 'Fast Pitch Eliminations',
    now: '30-Min Mentorship Sessions',
    title: 'Mentorship, Not Theatre',
    desc: 'IC 2025 featured rapid pitch sessions with investor panels. IC 2026\'s Pitch Floor gives every startup 30 minutes — 10 to present, 10 for Q&A, 10 for roadmap guidance. No 3-minute eliminations. Every founder gets heard.',
  },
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

export function WhyThisYear() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.05 })

  return (
    <section className="bg-surface py-24 px-6 md:px-12 w-full border-y border-gray-200 relative z-10">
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
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">IC 2025 → IC 2026</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Evolved, <br />Not Repeated
          </motion.h2>
          
          <motion.p 
            className="text-gray-500 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            IC 2025 at BITS Pilani Hyderabad proved the model. <br/> 
            IC 2026 in Anantapur doesn&apos;t repeat that playbook. It rewrites it.
          </motion.p>
        </div>

        {/* Evolution Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {EVOLUTION.map((item, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="bg-white border-b border-r border-gray-200 p-8 md:p-10 flex flex-col gap-5 group hover:bg-brand transition-colors duration-500 cursor-pointer"
            >
              {/* Last → Now pills */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold tracking-wider uppercase text-gray-400 line-through group-hover:text-white/40 transition-colors duration-500">
                  {item.last}
                </span>
                <span className="text-gray-300 text-xs group-hover:text-white/30 transition-colors duration-500">→</span>
                <span className="text-xs font-black tracking-wider uppercase text-brand group-hover:text-white transition-colors duration-500">
                  {item.now}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold text-black group-hover:text-white tracking-tight transition-colors duration-500">
                  {item.title}
                </h3>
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
