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
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
  },
}

export function WhoShouldAttend() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="bg-[#f8f8f8] py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="max-w-[93%] mx-auto flex flex-col gap-16">
        <motion.div 
          className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase flex items-center gap-4">
            <span className="h-px w-8 bg-[#5227FF]" />
            Who Should Attend
            <span className="h-px w-8 bg-[#5227FF]" />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight">
            Designed for Forward-Thinkers
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mt-2">
            Innovators Conclave 2026 is built for professionals seeking to stay ahead of industry trends and connect with potential partners and clients.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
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
                className="flex flex-col gap-4 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#f0f0f4] flex items-center justify-center text-[#5227FF] group-hover:bg-[#5227FF] group-hover:text-white transition-colors duration-300">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-black tracking-tight">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
