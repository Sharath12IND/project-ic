'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const DOMAINS = [
  { id: '01', title: 'Agri Tech Supply Chain', desc: 'Revolutionizing agricultural networks with immutable tracking, predictive crop analytics, and seamless global distribution solutions.', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop' },
  { id: '02', title: 'Edu Tech AIML', desc: 'Forging personalized generative learning models, automated assessments, and scaling quality education autonomously.', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop' },
  { id: '03', title: 'Health Care Biotech', desc: 'Deploying deep neural networks for rapid diagnostics, drug discovery, and bridging vital rural care gaps.', image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop' },
  { id: '04', title: 'Smart cities Civil Tech', desc: 'Engineering interconnected urban ecosystems with real-time traffic, waste, and municipal infrastructure telemetry.', image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=800&auto=format&fit=crop' },
  { id: '05', title: 'Sustainability Climate Action', desc: 'Architecting zero-emission tech, carbon offset tracking, and localized distributed energy grid solutions.', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800&auto=format&fit=crop' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
  }
}

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5 } 
  }
}

export function HackathonDomains() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, amount: 0.1 })

  return (
    <section className="py-24 px-6 md:px-12 w-full bg-white text-black relative z-10 font-sans border-y border-gray-200">
      <div ref={contentRef} className="max-w-7xl mx-auto flex flex-col">
        
        {/* Header — matches WhyAttend exactly */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Target Sectors</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            The Innovation Matrix
          </motion.h2>
          <motion.p
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Problem statements released strictly on hackathon day.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {DOMAINS.map((domain) => (
            <motion.div 
              key={domain.id}
              variants={itemVariants}
              className="border border-gray-200 flex flex-col justify-between group h-[320px] overflow-hidden relative cursor-pointer"
            >
               {/* Background Image */}
               <div 
                 className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                 style={{ backgroundImage: `url(${domain.image})` }}
               />
               
               {/* Dark Overlay */}
               <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-700" />

               {/* Default Content */}
               <div className="flex flex-col h-full transform transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-95 group-hover:opacity-0 relative z-10 p-8 md:p-10">
                 <span className="text-6xl font-black text-white/50">
                   {domain.id}
                 </span>
                 <h3 className="text-3xl font-black text-white tracking-tight mt-auto leading-[1.1]">
                   {domain.title}
                 </h3>
               </div>

               {/* Hover Reveal Overlay */}
               <div className="absolute inset-0 bg-brand/95 backdrop-blur-sm text-white p-8 md:p-10 flex flex-col justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] z-20">
                  <span className="text-sm font-black tracking-widest text-white/50 mb-4">{domain.id}</span>
                  <h3 className="text-xl font-bold mb-4 leading-tight">{domain.title}</h3>
                  <p className="text-white/80 leading-relaxed font-medium">
                    {domain.desc}
                  </p>
               </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
