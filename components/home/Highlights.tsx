'use client'

import Image from 'next/image'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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
  const containerRef = useRef<HTMLElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  
  const headingInView = useInView(headingRef, { once: true, amount: 0.5 })

  // GSAP Horizontal Pin
  useGSAP(() => {
    if (!stripRef.current || !containerRef.current) return

    const tween = gsap.to(stripRef.current, {
      x: () => {
        const stripWidth = stripRef.current?.scrollWidth || 0
        const windowWidth = window.innerWidth
        return -(stripWidth - windowWidth)
      },
      ease: "none",
    })

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "center center", 
      end: () => {
        const stripWidth = stripRef.current?.scrollWidth || 0
        const windowWidth = window.innerWidth
        return `+=${Math.abs(-(stripWidth - windowWidth)) * 1.5}`
      }, // Multiply by 1.5 to slow scrub rotation
      pin: true,
      animation: tween,
      scrub: 1,
      invalidateOnRefresh: true,
    })

    return () => {
      tween.kill()
    }
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="bg-surface py-12 md:py-24 w-full border-y border-gray-200 overflow-hidden">
      <div className="flex flex-col gap-12 w-full">
        <div ref={headingRef} className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headingInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
              Event Highlights
            </span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headingInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Glimpses of Impact
          </motion.h2>
          <motion.p
            className="text-gray-800 text-lg leading-relaxed mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Memorable moments and key achievements from previous editions that cement our position as India&apos;s premier conclave.
          </motion.p>
        </div>

        {/* GSAP Horizontal Strip - Paddings rebuilt as physical DOM bounds to stop WebKit collapse */}
        <div ref={stripRef} className="flex flex-row flex-nowrap gap-6 w-max">
          <div className="shrink-0 w-[7.5vw] sm:w-[25vw] md:w-[27.5vw] lg:w-[32.5vw] xl:w-[36vw]" />
          
          {HIGHLIGHTS.map((item, i) => (
            <motion.div
              key={i}
              className="group relative w-[85vw] sm:w-[50vw] md:w-[45vw] lg:w-[35vw] xl:w-[28vw] aspect-[4/5] sm:aspect-square bg-gray-100 overflow-hidden shrink-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={headingInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 1.0,
                delay: 0.4 + (0.1 * i),
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <div className="absolute w-full h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={i < 3}
                />
              </div>

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none" />

              <div className="absolute top-6 right-6 z-20">
                <span className="bg-brand text-white text-xs font-black tracking-widest uppercase px-4 py-2 shadow-lg">
                  {item.stats}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-8 z-20 flex flex-col gap-3">
                <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-white/80 font-medium text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
          
          <div className="shrink-0 w-[7.5vw] sm:w-[25vw] md:w-[27.5vw] lg:w-[32.5vw] xl:w-[36vw]" />
        </div>
      </div>
    </section>
  )
}
