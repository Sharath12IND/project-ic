'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

export function AboutHero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-black pt-20">
      
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0">
         <div className="absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b from-[#5227FF]/20 to-transparent" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#5227FF] rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-[93%] mx-auto flex flex-col items-center justify-center text-center gap-6">
        
        {/* Top Badge */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
           animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
           transition={{ duration: 1, ease: 'easeOut' }}
           className="px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
        >
           <span className="text-white font-bold tracking-[0.3em] uppercase text-sm md:text-base">5th Edition • 2026</span>
        </motion.div>

        {/* Massive Animated Typography */}
        <motion.h1 
           className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[1.1] tracking-tighter"
           initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
           animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
           transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Where Innovation <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">Meets Impact</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
           className="text-lg md:text-2xl text-white/60 max-w-3xl leading-relaxed mt-4 font-light"
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          Join the most influential innovators and entrepreneurs at India&apos;s premier platform for youth-led innovation.
        </motion.p>
        
        {/* Scroll Indicator */}
        <motion.div 
           className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5, duration: 1 }}
        >
           <div className="w-[1px] h-12 bg-white/20 origin-top overflow-hidden">
               <motion.div 
                 className="w-full h-full bg-white"
                 initial={{ y: '-100%' }}
                 animate={{ y: '100%' }}
                 transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
               />
           </div>
        </motion.div>

      </div>
    </section>
  )
}
