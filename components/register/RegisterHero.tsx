'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

export function RegisterHero() {
  const heroRef = useRef<HTMLElement>(null)
  const inView = useInView(heroRef, { once: true, amount: 0.3 })

  return (
    <section
      ref={heroRef}
      className="relative w-full bg-black pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 20%, rgba(82,39,255,0.18) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
        <motion.div
          className="inline-flex items-center gap-3"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="h-px w-8 bg-brand" />
          <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
            Registration
          </span>
          <span className="h-px w-8 bg-brand" />
        </motion.div>

        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight"
          initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        >
          Choose Your{' '}
          <span className="text-brand">Pass</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          Secure your spot at Innovators Conclave 2026. Select a registration
          category that matches your participation.
        </motion.p>
      </div>
    </section>
  )
}
