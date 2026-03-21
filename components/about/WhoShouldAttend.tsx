'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Lightbulb, TrendingUp, CircleDollarSign, Cpu, Microscope, Users } from 'lucide-react'

const AUDIENCES = [
  {
    title: 'Innovators',
    desc: 'Student innovators and entrepreneurs looking for inspiration, new opportunities, and strategic connections to scale their ventures.',
    icon: Lightbulb,
  },
  {
    title: 'Business Leaders',
    desc: 'CEOs, Directors, and Senior Executives seeking insights into emerging trends and strategies to drive organizational growth.',
    icon: TrendingUp,
  },
  {
    title: 'Investors',
    desc: 'Angels, VCs, and investment professionals looking to identify promising startups and emerging market opportunities.',
    icon: CircleDollarSign,
  },
  {
    title: 'Technology Innovators',
    desc: 'Tech founders, CTOs, and product leaders focused on emerging technologies and digital transformation.',
    icon: Cpu,
  },
  {
    title: 'Industry Specialists',
    desc: 'Subject matter experts bringing deep industry knowledge to share with peers and explore cross-sector innovations.',
    icon: Microscope,
  },
  {
    title: 'Business Service Providers',
    desc: 'Consultants, advisors, and service providers seeking to connect with potential clients and expand their network.',
    icon: Users,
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
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
  },
}

export function WhoShouldAttend() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 })

  return (
    <section ref={sectionRef} className="bg-black py-24 px-6 md:px-12 w-full text-white">
      <div className="max-w-[93%] mx-auto flex flex-col gap-16">
        
        {/* Header Content */}
        <motion.div 
          className="flex flex-col items-start gap-4 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Audience Profile</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            Designed for <br /> Forward-Thinkers
          </h2>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6">
            Innovators Conclave 2026 is built for professionals seeking to stay ahead of industry trends and connect with potential partners and clients.
          </p>
        </motion.div>

        {/* Audience List (Masonry / Column Layout) */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-8 border-t border-white/10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {AUDIENCES.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-colors duration-300 shrink-0 mt-1">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-2">
                   <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                   <p className="text-white/50 leading-relaxed text-sm">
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
