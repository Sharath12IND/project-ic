'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

export function HackathonPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="bg-white py-24 px-6 md:px-12 w-full flex items-center min-h-[80vh]">
      <div className="max-w-[93%] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center w-full">
        {/* ── Content ── */}
        <div className="flex-1 flex flex-col gap-6 lg:pr-8">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-[#5227FF]" />
            <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
              36-Hour Hackathon
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Code. Create. <br />
            <span>Dominate.</span>
          </motion.h2>

          <motion.p
            className="text-gray-800 text-lg md:text-xl leading-relaxed"
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          >
            Join 500+ top developers and designers in our flagship arena.
            Tackle real-world problem statements from tech giants, push your limits, and compete for massive prize pools over 36 adrenaline-fueled hours.
          </motion.p>

          <motion.div
            className="grid grid-cols-2 gap-8 py-8 border-y border-gray-300"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          >
            <div className="flex flex-col gap-2">
              <span className="text-4xl lg:text-6xl font-black text-black">₹5L+</span>
              <span className="text-sm font-bold tracking-widest text-gray-500 uppercase">Prize Pool</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl lg:text-6xl font-black text-black">10+</span>
              <span className="text-sm font-bold tracking-widest text-gray-500 uppercase">Tracks</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          >
            <Link
              href="/hackathon"
              className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 group w-fit"
            >
              Enter the Arena
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>

        {/* ── Visual with clip-path reveal ── */}
        <motion.div
          className="flex-1 w-full"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={isInView ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}}
          transition={{ duration: 1.3, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="relative aspect-4/3 lg:aspect-square w-full overflow-hidden shadow-2xl shadow-gray-200/50">
            <Image
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop"
              alt="Hackathon coding arena"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
