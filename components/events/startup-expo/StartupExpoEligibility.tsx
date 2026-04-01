'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const ELIGIBILITY = [
  { title: 'Student Startups', desc: 'College and university student teams with innovative products or prototypes.' },
  { title: 'Early-Stage', desc: 'Startups at Idea, Prototype, MVP, or Early traction stage ready for demonstration.' },
  { title: 'Tech & Innovation', desc: 'Technology and innovation-driven teams working on scalable, impactful solutions.' },
]

const DOMAINS = [
  { id: '01', title: 'Deep Tech & AI', desc: 'Data & Enterprise Solutions driving next-gen intelligence.' },
  { id: '02', title: 'Defence & Aerospace', desc: 'Drones & Strategic Technologies for national security and beyond.' },
  { id: '03', title: 'Climate Tech', desc: 'Sustainability solutions tackling pressing environmental challenges.' },
  { id: '04', title: 'HealthTech & AgriTech', desc: 'Social Innovation improving lives and livelihoods at scale.' },
  { id: '05', title: 'Smart Infrastructure', desc: 'GovTech solutions modernizing public services and cities.' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' as const }
  },
}

export function StartupExpoEligibility() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.1 })
  const domainsRef = useRef<HTMLDivElement>(null)
  const domainsInView = useInView(domainsRef, { once: true, amount: 0.1 })

  return (
    <section className="relative z-10 bg-white py-24 px-6 md:px-12 w-full text-black border-y border-gray-200">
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
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Eligibility</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tighter text-black"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Who Can <br />Apply
          </motion.h2>
          
          <motion.p 
            className="text-gray-500 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            The Startup Expo is open to early-stage and student startups with preference given to specific high-impact domains.
          </motion.p>
        </div>

        {/* Eligibility Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {ELIGIBILITY.map((item, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="bg-surface border-b border-r border-gray-200 p-10 flex flex-col gap-8 group hover:bg-brand transition-colors duration-500 cursor-pointer"
            >
              <span className="text-5xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-3">
                 <h3 className="text-2xl font-bold text-black group-hover:text-white tracking-tight transition-colors duration-500">{item.title}</h3>
                 <p className="text-gray-500 leading-relaxed text-sm group-hover:text-white/80 transition-colors duration-500">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Focus Domains */}
        <div ref={domainsRef} className="mt-24">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto mb-16">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={domainsInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Preferred Domains</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-3xl md:text-5xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={domainsInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              High-Impact Sectors
            </motion.h2>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={domainsInView ? "visible" : "hidden"}
          >
            {DOMAINS.map((domain) => (
              <motion.div 
                key={domain.id}
                variants={itemVariants}
                className="border border-gray-200 bg-surface p-8 md:p-10 flex flex-col gap-4 group hover:border-brand/50 transition-all duration-500 cursor-pointer hover:bg-brand/5"
              >
                <span className="text-4xl font-black text-gray-200 group-hover:text-brand transition-colors duration-500">
                  {domain.id}
                </span>
                <h3 className="text-xl font-bold text-black tracking-tight">{domain.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{domain.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
