'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const PRIZES = [
  { place: '1st Prize', amount: '₹20K', detail: 'with Certificate and Medal' },
  { place: '2nd Prize', amount: '₹10K', detail: 'with Certificate and Medal' },
  { place: '3rd Prize', amount: '₹5K', detail: 'with Certificate and Medal' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8 } 
  }
}

export function SchoolInnovationAwards() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.3 })

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 w-full bg-black text-white border-t border-white/10 relative z-20 overflow-hidden">
      
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl aspect-square flex items-center justify-center opacity-[0.05] pointer-events-none select-none">
         <motion.svg 
            viewBox="0 0 100 100" 
            className="w-[120%] h-[120%] origin-center"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
         >
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 6" />
         </motion.svg>
      </div>

      <div className="max-w-[93%] mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center text-center gap-4 relative z-10">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Recognition</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-5xl md:text-7xl font-black tracking-tighter mt-2 text-white"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Awards & <br /> 
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-500 to-white">Prizes</span>
          </motion.h2>
          <motion.p
            className="text-white/50 text-lg md:text-xl max-w-2xl leading-relaxed mt-2 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            All participating students will receive a Certificate of Participation. Awards are given based on the recommendation of the evaluation committee.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 mt-16 w-full max-w-5xl relative z-10 items-stretch"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {PRIZES.map((prize, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className={`relative bg-linear-to-b from-white/5 to-transparent border border-white/10 py-12 px-8 flex flex-col items-center justify-center text-center group cursor-default transition-all duration-500 transform hover:scale-[1.03] hover:border-brand/50 hover:shadow-[0_0_40px_rgba(82,39,255,0.15)] ${idx === 0 ? 'md:scale-[1.02] border-brand/30' : ''}`}
            >
               <div className="relative z-10 flex flex-col items-center gap-3 transition-transform duration-500 group-hover:-translate-y-2">
                 <span className={`text-sm font-black tracking-[0.2em] uppercase transition-colors duration-500 ${idx === 0 ? 'text-brand' : 'text-gray-400 group-hover:text-white'}`}>
                   {prize.place}
                 </span>
                 <span className="text-6xl lg:text-8xl font-black text-white leading-none transition-all duration-500 group-hover:text-brand group-hover:drop-shadow-[0_0_15px_rgba(82,39,255,0.5)]">
                   {prize.amount}
                 </span>
                 <span className="text-sm text-gray-500 group-hover:text-white/60 transition-colors duration-500 mt-2">
                   {prize.detail}
                 </span>
               </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
