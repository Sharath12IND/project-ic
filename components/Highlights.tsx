'use client'

import Image from 'next/image'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const HIGHLIGHTS = [
  {
    title: 'Keynote Sessions',
    stats: '10+ Hours',
    desc: 'Over 40+ industry-leading speakers sharing insights and vision.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Networking',
    stats: '1500+ Attendees',
    desc: 'Over 200+ business connections made during structured networking sessions.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Innovation Showcase',
    stats: '12 Startups',
    desc: 'Providing platform to 30+ emerging startups that received immediate funding.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Women Leadership',
    stats: '15+ Panels',
    desc: 'Celebrating 45% women participation with dedicated sessions by prominent leaders.',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Global Participation',
    stats: '18 Countries',
    desc: 'Hosted international business delegations fostering cross-border collaborations.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Media Coverage',
    stats: '300+ Mentions',
    desc: 'Featured in 50+ major publications reaching over 2 million enthusiasts.',
    image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=800&auto=format&fit=crop',
  },
]

export function Highlights() {
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.5 })
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 })

  return (
    <section className="bg-[#f8f8f8] py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="max-w-[93%] mx-auto flex flex-col gap-12">
        <div ref={headingRef} className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headingInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-[#5227FF]" />
            <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
              Event Highlights
            </span>
            <span className="h-px w-8 bg-[#5227FF]" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headingInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Glimpses of Impact
          </motion.h2>
          <motion.p
            className="text-gray-800 text-lg leading-relaxed mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          >
            Memorable moments and key achievements from previous editions that cement our position as India&apos;s premier conclave.
          </motion.p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, i) => (
            <motion.div
              key={i}
              className="group relative aspect-square sm:aspect-4/3 lg:aspect-square bg-gray-100 overflow-hidden"
              style={{ perspective: '1000px' }}
              initial={{ opacity: 0, y: 60, rotateX: 15 }}
              animate={gridInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.1 * i,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent z-10 pointer-events-none" />

              <motion.div
                className="absolute top-6 right-6 z-20"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={gridInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.15 * i + 0.3,
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                }}
              >
                <span className="bg-[#5227FF] text-white text-xs font-black tracking-widest uppercase px-4 py-2">
                  {item.stats}
                </span>
              </motion.div>

              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col gap-3">
                <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-white/80 font-medium text-sm leading-snug">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
