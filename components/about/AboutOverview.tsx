'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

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
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
}

const STATS = [
  { value: '1000+', label: 'Innovators' },
  { value: '30+', label: 'Speakers' },
  { value: '50+', label: 'Exhibition Booths' },
  { value: '5+', label: 'Panel Discussions' },
]

export function AboutOverview() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

  return (
    <section ref={sectionRef} className="bg-white py-24 px-6 md:px-12 w-full">
      <div className="max-w-[93%] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        
        {/* Left: Heading & Intro */}
        <motion.div 
          className="flex-1 sticky top-32 flex flex-col gap-6"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">The Platform</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black leading-tight tracking-tight">
            Building the Future <br className="hidden lg:block"/>
            <span className="text-brand">Through Collaboration</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mt-4">
            <strong className="text-black font-bold">Innovators Conclave 2026</strong> is not just an event; it is a movement. We bring together student innovators from across the country to solve real-world challenges, launch disruptive ideas, and connect directly with mentors, investors, and industry leaders.
          </p>
        </motion.div>

        {/* Right: Bento Metrics */}
        <motion.div 
          className="flex-1 w-full grid grid-cols-2 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {STATS.map((stat, i) => (
             <motion.div 
               key={i} 
               variants={itemVariants} 
               className="bg-surface p-8 sm:p-12 flex flex-col justify-center items-center text-center gap-2 rounded-2xl border border-gray-100 min-h-[220px]"
             >
                <h3 className="text-5xl md:text-6xl font-black text-black tracking-tighter">{stat.value}</h3>
                <p className="text-brand font-bold uppercase tracking-widest text-sm mt-2">{stat.label}</p>
             </motion.div>
          ))}
          
          <motion.div 
             variants={itemVariants}
             className="col-span-2 bg-black p-8 sm:p-12 flex flex-col justify-center gap-4 rounded-2xl mt-2"
          >
             <h3 className="text-2xl md:text-3xl font-black text-white">3 Days. 1 Unified Platform.</h3>
             <p className="text-white/70 leading-relaxed">
               Experience a transformative journey tailored to critical domains including DeepTech, AgriTech, ClimateTech, and Future Mobility at the BITS Pilani Hyderabad Campus.
             </p>
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  )
}
