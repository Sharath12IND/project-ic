'use client'

import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function PartnersHero() {
  const gridRef = useRef<HTMLDivElement>(null)

  // GSAP floating grid animation
  useEffect(() => {
    if (!gridRef.current) return
    
    const cells = gridRef.current.querySelectorAll('.grid-cell')
    
    const ctx = gsap.context(() => {
      cells.forEach((cell, i) => {
        gsap.to(cell, {
          y: `${(i % 2 === 0 ? -1 : 1) * 15}px`,
          opacity: 0.3 + Math.random() * 0.3,
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.1,
        })
      })
    }, gridRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[50vh] bg-linear-to-b from-brand/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-brand rounded-full blur-[150px] opacity-10" />
      </div>

      {/* Animated Grid Background */}
      <div 
        ref={gridRef}
        className="absolute inset-0 z-0 pointer-events-none grid grid-cols-8 md:grid-cols-12 gap-4 p-8 opacity-20"
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <div 
            key={i} 
            className="grid-cell aspect-square border border-white/10 opacity-0"
            style={{ 
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[93%] mx-auto flex flex-col items-center justify-center text-center gap-6">
        
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
        >
          <span className="text-white font-bold tracking-[0.3em] uppercase text-sm md:text-base">Strategic Partnerships</span>
        </motion.div>

        {/* Massive Animated Typography */}
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white via-white to-white/40">Scale Your</span> <br />
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white via-white to-brand">Impact</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          className="text-lg md:text-2xl text-white/60 max-w-3xl leading-relaxed mt-4 font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          Partner with India&apos;s premier youth innovation summit. Connect with 1000+ innovators, entrepreneurs, and industry leaders.
        </motion.p>

      </div>

    </section>
  )
}
