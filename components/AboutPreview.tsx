'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

export function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 md:px-12 w-full max-w-[93%] mx-auto flex flex-col lg:flex-row gap-16 items-center"
    >
      {/* ── Content ── */}
      <div className="flex-1 flex flex-col gap-6 lg:pr-10">
        <motion.div
          className="inline-flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="h-px w-8 bg-[#5227FF]" />
          <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
            About The Conclave
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        >
          India&apos;s Premier Youth <br className="hidden md:block" />
          <span>
            Innovation Platform
          </span>
        </motion.h2>

        <motion.div
          className="flex flex-col gap-6 mt-4 text-gray-800 text-lg leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
        >
          <p>
            Innovators Conclave 2026 is a premier platform bringing together student
            innovators, entrepreneurs, and change-makers from across the country.
            This immersive event in Hyderabad features keynote presentations, multi-track
            hackathons, panel discussions, and expansive exhibition opportunities.
          </p>
          <p>
            IC2026 focuses on <strong className="text-black font-medium">&quot;Where Innovation Meets Impact&quot;</strong> —
            exploring emerging trends, deep-tech solutions, and strategies that will shape the future.
            Join us to connect with industry pioneers, secure seed capital, and accelerate your vision.
          </p>
        </motion.div>

        <motion.div
          className="mt-8 flex items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <Link
            href="/about"
            className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 group w-fit"
          >
            Discover More
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>

      {/* ── Visual/Grid ── */}
      <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 lg:mt-0">
        <div className="flex flex-col gap-4 sm:pt-12">
          {/* Card 1 */}
          <motion.div
            className="relative aspect-video sm:aspect-4/5 w-full overflow-hidden group"
            initial={{ opacity: 0, x: -40, rotateY: 5 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
          >
            <Image
              src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=800&auto=format&fit=crop"
              alt="Mentorship"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10" />
            <div className="absolute inset-0 border border-black/10 group-hover:border-[#5227FF]/50 transition-colors duration-500 z-20 pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-20">
              <p className="text-white font-bold text-lg">Mentorship</p>
              <p className="text-white/60 text-sm">40+ Industry Experts</p>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Card 2 */}
          <motion.div
            className="relative aspect-video sm:aspect-4/5 w-full overflow-hidden group"
            initial={{ opacity: 0, x: 40, rotateY: -5 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.19, 1, 0.22, 1] }}
          >
            <Image
              src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop"
              alt="Networking"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10" />
            <div className="absolute inset-0 border border-black/10 group-hover:border-[#5227FF]/50 transition-colors duration-500 z-20 pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-20">
              <p className="text-white font-bold text-lg">Connections</p>
              <p className="text-white/60 text-sm">1000+ Participants</p>
            </div>
          </motion.div>

          {/* Highlight Box */}
          <motion.div
            className="bg-linear-to-br from-[#5227FF] to-[#3615b5] p-6 sm:p-8 flex flex-col justify-center gap-2 shadow-2xl border border-[#5227FF]/50 relative overflow-hidden group min-h-40 sm:min-h-auto"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.5, type: 'spring', stiffness: 150, damping: 18 }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:bg-position-[100%_100%] transition-all duration-1000 ease-out" />
            <h4 className="text-4xl lg:text-5xl font-black text-white relative z-10">₹10L+</h4>
            <p className="text-white/90 font-bold text-sm tracking-widest uppercase relative z-10 mt-1">Seed Capital Grants</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
