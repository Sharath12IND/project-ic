'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { TrendingUp, Users, BookOpen, MessageSquare, Lightbulb, Target, Store, Rocket } from 'lucide-react'

const REASONS = [
  {
    title: 'Market Trends',
    desc: 'Gain valuable insights into emerging market trends and industry-specific forecasts from leading experts and thought leaders.',
    icon: TrendingUp,
  },
  {
    title: 'Networking',
    desc: 'Connect with 1000+ innovators, industry leaders, investors, and potential business partners from across various sectors.',
    icon: Users,
  },
  {
    title: 'Knowledge',
    desc: 'Learn from 45+ industry-leading speakers sharing their expertise, insights, and success stories through keynotes and workshops.',
    icon: BookOpen,
  },
  {
    title: 'Panels',
    desc: 'Engage with thought-provoking panel discussions featuring diverse perspectives on critical business challenges and opportunities.',
    icon: MessageSquare,
  },
  {
    title: 'Innovation',
    desc: 'Discover cutting-edge technologies, innovative business models, and disruptive strategies that are reshaping industries.',
    icon: Lightbulb,
  },
  {
    title: 'Opportunities',
    desc: 'Explore business development, investment, and partnership opportunities through structured networking sessions and exhibits.',
    icon: Target,
  },
  {
    title: 'Exhibition',
    desc: 'Visit 50+ exhibition booths showcasing innovative products, services, and solutions from leading companies and startups.',
    icon: Store,
  },
  {
    title: 'Inspiration',
    desc: 'Get inspired by success stories, case studies, and visionary ideas that can help you transform your business approach.',
    icon: Rocket,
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
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
  },
}

export function WhyAttend() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  return (
    <section ref={sectionRef} className="bg-surface py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="max-w-[93%] mx-auto flex flex-col gap-16">
        
        {/* Header */}
        <motion.div 
          className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Why Attend</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black leading-tight tracking-tight">
            Expand Your Horizon
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2">
            Innovators Conclave 2026 offers unprecedented access to the ideas, people, and technologies shaping the future.
          </p>
        </motion.div>

        {/* 8-Point Masonry / Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {REASONS.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="group relative bg-white border border-gray-100 p-8 flex flex-col gap-5 hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Background Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-surface-hover flex items-center justify-center text-brand group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                
                {/* Content */}
                <div className="flex flex-col gap-2 relative z-10">
                  <h3 className="text-xl font-bold text-black">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
