'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const FORMAT_STEPS = [
  {
    time: '10 Minutes',
    title: 'Startup Presentation',
    desc: 'Founders clearly explain their context, challenges, product, and vision in a structured presentation format.',
    tag: 'Present',
  },
  {
    time: '10 Minutes',
    title: 'Expert Q&A & Discussion',
    desc: 'Mentors and ecosystem experts ask deeper, relevant questions to understand the startup in depth.',
    tag: 'Discuss',
  },
  {
    time: '10 Minutes',
    title: 'Mentorship & Roadmap',
    desc: 'Startups receive actionable and practical guidance with a next-step roadmap from experienced mentors.',
    tag: 'Guide',
  },
]

const PANEL_MEMBERS = [
  'Incubator and accelerator leaders',
  'Industry and corporate innovation leaders',
  'Startup ecosystem enablers',
  'Domain experts and senior mentors',
]

export function PitchFloorFormat() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const timelineRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelInView = useInView(panelRef, { once: true, amount: 0.3 })

  useGSAP(() => {
    if (!timelineRef.current) return

    gsap.set('.pitchformat-progress-line', { height: 0 })

    gsap.to('.pitchformat-progress-line', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      }
    })

    const nodes = gsap.utils.toArray('.pitchformat-node') as HTMLElement[]
    nodes.forEach((node) => {
      gsap.from(node, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  }, { scope: timelineRef })

  return (
    <section className="bg-black text-white py-24 px-6 md:px-12 w-full border-t border-white/10 relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-16">

        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center gap-4">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headerInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">30-Minute Format</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Structured Interaction
          </motion.h2>
          <motion.p
            className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed mt-2 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Each startup receives 30 minutes of structured interaction — ensuring meaningful engagement, not rapid elimination.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative w-full py-6">
          {/* Background Line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-white/10 rounded-full" />
          {/* Glowing Progress Line */}
          <div className="pitchformat-progress-line absolute left-[22px] top-0 w-[4px] bg-brand shadow-[0_0_15px_rgba(82,39,255,0.6)] rounded-full h-0 z-10 origin-top" />

          <div className="flex flex-col gap-0 relative z-20">
            {FORMAT_STEPS.map((item, i) => (
              <div
                key={i}
                className="pitchformat-node flex items-start gap-6 group"
              >
                {/* Node Dot */}
                <div className="flex flex-col items-center shrink-0 pt-6">
                  <div className="w-[12px] h-[12px] rounded-full border-2 relative z-20 transition-all duration-300 bg-brand border-brand shadow-[0_0_10px_rgba(82,39,255,0.5)]" />
                </div>

                {/* Content */}
                <div className="flex-1 border-b border-white/5 py-6 group-hover:border-white/15 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8">
                    <span className="text-brand font-black tracking-wider text-xs uppercase shrink-0 sm:w-[180px] sm:text-right sm:pt-1">
                      {item.time}
                    </span>
                    <div className="flex-1 mt-2 sm:mt-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-lg font-bold text-white group-hover:text-brand/90 transition-colors duration-300 leading-tight">
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-black tracking-widest uppercase text-brand bg-brand/10 border border-brand/20 px-3 py-1">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-white/50 text-sm leading-relaxed mt-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review Panel */}
        <div ref={panelRef} className="mt-8">
          <motion.div 
            className="border border-white/10 p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            animate={panelInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Review Panel</span>
            <h3 className="text-2xl md:text-3xl font-black text-white mt-4 tracking-tight">
              Mentors, Not Judges
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mt-3 max-w-xl">
              Startups are reviewed by mentors and ecosystem experts — not judges. Their role is to understand, identify strengths and gaps, and recommend appropriate pathways.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              {PANEL_MEMBERS.map((member, i) => (
                <li key={i} className="flex items-center gap-3 text-white/70 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                  {member}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
