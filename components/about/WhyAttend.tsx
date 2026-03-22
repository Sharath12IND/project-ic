'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const REASONS = [
  {
    title: 'Market Trends',
    desc: 'Gain valuable insights into emerging market trends and industry-specific forecasts from leading experts and thought leaders.',
  },
  {
    title: 'Networking',
    desc: 'Connect with 1000+ innovators, industry leaders, investors, and potential business partners from across various sectors.',
  },
  {
    title: 'Knowledge',
    desc: 'Learn from 45+ industry-leading speakers sharing their expertise, insights, and success stories through keynotes and workshops.',
  },
  {
    title: 'Panels',
    desc: 'Engage with thought-provoking panel discussions featuring diverse perspectives on critical business challenges and opportunities.',
  },
  {
    title: 'Innovation',
    desc: 'Discover cutting-edge technologies, innovative business models, and disruptive strategies that are reshaping industries.',
  },
  {
    title: 'Opportunities',
    desc: 'Explore business development, investment, and partnership opportunities through structured networking sessions and exhibits.',
  },
  {
    title: 'Exhibition',
    desc: 'Visit 50+ exhibition booths showcasing innovative products, services, and solutions from leading companies and startups.',
  },
  {
    title: 'Inspiration',
    desc: 'Get inspired by success stories, case studies, and visionary ideas that can help you transform your business approach.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5 }
  },
}

export function WhyAttend({ preview = false }: { preview?: boolean }) {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.1 })

  const displayItems = preview ? REASONS.slice(0, 4) : REASONS

  return (
    <section className="bg-surface py-24 px-6 md:px-12 w-full border-y border-gray-200">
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
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Why Attend</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Expand Your Horizon
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Innovators Conclave 2026 offers unprecedented access to the ideas, people, and technologies shaping the future.
          </motion.p>
        </div>

        {/* 8-Point Sharp Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-200 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {displayItems.map((item, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="bg-white border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500"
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

        {/* View More CTA for Preview */}
        {preview && (
          <motion.div 
            className="flex justify-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <Link 
              href="/about" 
              className="group inline-flex items-center gap-3 bg-brand text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:bg-brand-hover"
            >
              Discover All Reasons
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        )}

      </div>
    </section>
  )
}
