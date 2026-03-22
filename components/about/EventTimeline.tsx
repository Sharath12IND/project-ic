'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const PROGRAM = [
  {
    day: 'Day 1',
    date: 'Oct 25, 2026',
    title: 'Kickoff & Ideation',
    desc: 'Attend the opening ceremony, receive problem statements, firm up your teams, and begin intensive brainstorming with direct mentor guidance.',
  },
  {
    day: 'Day 2',
    date: 'Oct 26, 2026',
    title: 'Development & Mentorship',
    desc: 'Deep immersive work on developing your solution. Benefit from continuous mentor support, expert technical workshops, and progress check-ins.',
  },
  {
    day: 'Day 3',
    date: 'Oct 27, 2026',
    title: 'Pitch & Awards',
    desc: 'Complete your project, refine your presentation, and pitch your solution to the judges for evaluation, seed capital awards, and incubation offers.',
  },
]

export function EventTimeline() {
  const container = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })

  useGSAP(() => {
    // The glowing progress line that scrubs with scroll
    gsap.to('.progress-line', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      }
    })

    // Timeline items pop in sequentially as they enter the viewport
    const cards = gsap.utils.toArray('.timeline-item') as HTMLElement[]
    cards.forEach((card) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      })
    })

  }, { scope: container })

  return (
    <section className="bg-white py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center gap-4">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headerInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Event Format</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-tight tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            The 3-Day Innovation Journey
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div ref={container} className="relative w-full py-10">
          
          {/* Background Line */}
          <div className="absolute left-[24px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gray-200 rounded-full" />
          
          {/* Glowing Progress Line */}
          <div className="progress-line absolute left-[24px] md:left-1/2 md:-translate-x-1/2 top-0 w-[4px] bg-brand shadow-[0_0_15px_rgba(82,39,255,0.6)] rounded-full h-0 z-10 origin-top" />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-16 relative z-20">
            {PROGRAM.map((item, i) => {
              const isEven = i % 2 === 0
              return (
                <div key={i} className={`timeline-item flex flex-col md:flex-row items-start md:items-center w-full`}>
                  
                  {/* Left Side (Desktop Only) */}
                  <div className={`hidden md:flex flex-col justify-center flex-1 ${isEven ? 'items-end text-right pr-12' : 'invisible'}`}>
                     {isEven && (
                       <div className="max-w-md">
                         <span className="text-brand font-bold uppercase tracking-wider text-sm">{item.date}</span>
                         <h3 className="text-2xl font-black text-black">{item.title}</h3>
                         <p className="text-gray-600 leading-relaxed mt-1">{item.desc}</p>
                       </div>
                     )}
                  </div>

                  {/* Center Node */}
                  <div className={`absolute left-0 md:static md:w-auto flex justify-center w-[50px] shrink-0 md:px-6 ${isEven ? '-ml-6' : 'ml-6'}`}>
                    <div className="w-12 h-12 bg-brand shadow-sm flex items-center justify-center relative z-20">
                      <span className="font-bold text-white uppercase tracking-widest text-[10px]">Day {i + 1}</span>
                    </div>
                  </div>

                  {/* Right Side (Desktop + Mobile) */}
                  <div className="flex-1 ml-16 md:ml-0 md:pl-6 flex flex-col justify-center">
                    <div className={`max-w-md ${isEven ? 'md:hidden' : ''}`}>
                         <span className="text-brand font-bold uppercase tracking-wider text-sm">{item.date}</span>
                         <h3 className="text-2xl font-black text-black">{item.title}</h3>
                         <p className="text-gray-600 leading-relaxed mt-1">{item.desc}</p>
                    </div>
                  </div>

                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
