'use client'

import Link from 'next/link'
import { ArrowRight, Ticket } from 'lucide-react'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

  return (
    <section
      ref={sectionRef}
      className="bg-[#f8f8f8] py-24 px-6 md:px-12 w-full text-black overflow-hidden relative border-t border-gray-200"
    >
      {/* Animated radial gradient pulse */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at center, #5227ff 0%, transparent 60%)",
          backgroundSize: "100% 100%",
        }}
        initial={{ scale: 0.5, opacity: 0.8 }}
        animate={{
          scale: 1.8,
          opacity: 0,
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
        <motion.div
          className="inline-flex items-center gap-3"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="h-px w-8 bg-[#5227FF]" />
          <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
            Don&apos;t Miss Out
          </span>
          <span className="h-px w-8 bg-[#5227FF]" />
        </motion.div>

        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-black text-black leading-tight tracking-tight"
          initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        >
          Ready to Shape the <br className="hidden md:block" />
          <motion.span
            className="text-[#5227FF] tracking-normal uppercase inline-block"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              duration: 0.9,
              delay: 0.4,
              type: 'spring',
              stiffness: 180,
              damping: 14,
            }}
          >
            Future?
          </motion.span>
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl text-gray-700 max-w-2xl font-light"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
        >
          Join thousands of innovators, creators, and industry leaders at India&apos;s premier tech summit.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 mt-6 w-full justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5, type: 'spring', stiffness: 150, damping: 18 }}
        >
          <Link
            href="/register"
            className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-base font-black tracking-widest uppercase px-10 py-5 transition-colors duration-300 group"
          >
            <Ticket size={20} />
            Get Your Pass
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        <motion.p
          className="text-sm text-gray-500 mt-4 tracking-wide"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Limited early-bird tickets available.
        </motion.p>
      </div>
    </section>
  )
}
