'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const AUDIENCES = [
  {
    title: 'Innovators',
    desc: 'Student innovators and entrepreneurs looking for inspiration, new opportunities, and strategic connections to scale their ventures.',
  },
  {
    title: 'Business Leaders',
    desc: 'CEOs, Directors, and Senior Executives seeking insights into emerging trends and strategies to drive organizational growth.',
  },
  {
    title: 'Investors',
    desc: 'Angels, VCs, and investment professionals looking to identify promising startups and emerging market opportunities.',
  },
  {
    title: 'Technology Innovators',
    desc: 'Tech founders, CTOs, and product leaders focused on emerging technologies and digital transformation.',
  },
  {
    title: 'Industry Specialists',
    desc: 'Subject matter experts bringing deep industry knowledge to share with peers and explore cross-sector innovations.',
  },
  {
    title: 'Business Service Providers',
    desc: 'Consultants, advisors, and service providers seeking to connect with potential clients and expand their network.',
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

export function WhoShouldAttend({ preview = false }: { preview?: boolean }) {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.15 })

  const displayItems = preview ? AUDIENCES.slice(0, 3) : AUDIENCES

  return (
    <section className={`relative z-30 bg-black py-24 px-6 md:px-12 w-full text-white ${preview ? '' : '-mt-[100vh]'}`}>
      <div ref={contentRef} className="max-w-[93%] mx-auto flex flex-col pt-12">
        
        {/* Header Content */}
        <div className="flex flex-col items-start gap-4 max-w-3xl">
          <motion.div
            className="inline-flex items-center gap-3 origin-left"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Audience Profile</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Designed for <br /> Forward-Thinkers
          </motion.h2>
          
          <motion.p 
            className="text-white/60 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Innovators Conclave 2026 is built strictly for professionals seeking to lead industry trends, secure crucial early capital, and forge deep strategic partnerships.
          </motion.p>
        </div>

        {/* Sharp Architectural Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-white/10 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {displayItems.map((item, i) => (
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
                 <p className="text-white/50 leading-relaxed text-sm">
                   {item.desc}
                 </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More CTA for Preview */}
        {preview && (
          <motion.div 
            className="flex justify-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <Link 
              href="/about" 
              className="group inline-flex items-center gap-3 bg-white text-black text-sm font-black tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:bg-gray-200"
            >
              View Full Profile
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  )
}
