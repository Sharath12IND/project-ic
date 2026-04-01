'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const SELECTION_STEPS = [
  {
    title: 'Application',
    desc: 'Startups must apply in advance through the official registration process. Walk-ins are not accepted.',
    tag: 'Step 1',
  },
  {
    title: 'Committee Review',
    desc: 'Applications will be reviewed by a dedicated selection committee for quality and relevance.',
    tag: 'Step 2',
  },
  {
    title: 'Innovation Depth',
    desc: 'Selection evaluates the depth of innovation, uniqueness of the solution, and technical sophistication.',
    tag: 'Criteria',
  },
  {
    title: 'Problem Relevance',
    desc: 'How well the startup addresses a real-world problem with clear market or social impact.',
    tag: 'Criteria',
  },
  {
    title: 'Solution Clarity',
    desc: 'The clarity and coherence of the proposed solution, including feasibility and scalability.',
    tag: 'Criteria',
  },
  {
    title: 'Demo Readiness',
    desc: 'Readiness for demonstration — ability to showcase working products, prototypes, or meaningful demos.',
    tag: 'Criteria',
  },
]

export function StartupExpoSelection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const timelineRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!timelineRef.current) return

    gsap.set('.exposelection-progress-line', { height: 0 })

    gsap.to('.exposelection-progress-line', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      }
    })

    const nodes = gsap.utils.toArray('.exposelection-node') as HTMLElement[]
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
    <section className="bg-surface text-black py-24 px-6 md:px-12 w-full border-y border-gray-200 relative z-10">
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
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Strictly 20 Stalls</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Selection Process
          </motion.h2>
          <motion.p
            className="text-gray-600 text-lg md:text-xl max-w-2xl leading-relaxed mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Participation in the Startup Expo is strictly based on selection. As only 20 stalls are available, applications are carefully reviewed.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative w-full py-6">
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gray-200 rounded-full" />
          <div className="exposelection-progress-line absolute left-[22px] top-0 w-[4px] bg-brand shadow-[0_0_15px_rgba(82,39,255,0.4)] rounded-full h-0 z-10 origin-top" />

          <div className="flex flex-col gap-0 relative z-20">
            {SELECTION_STEPS.map((item, i) => (
              <div
                key={i}
                className="exposelection-node flex items-start gap-6 group"
              >
                <div className="flex flex-col items-center shrink-0 pt-6">
                  <div className={`w-[12px] h-[12px] rounded-full border-2 relative z-20 transition-all duration-300 ${
                    item.tag.startsWith('Step')
                      ? 'bg-brand border-brand shadow-[0_0_10px_rgba(82,39,255,0.4)]'
                      : 'bg-surface border-gray-300 group-hover:border-brand group-hover:bg-brand/20'
                  }`} />
                </div>

                <div className="flex-1 border-b border-gray-200 py-6 group-hover:border-brand/30 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8">
                    <span className="text-brand font-black tracking-wider text-xs uppercase shrink-0 sm:w-[120px] sm:text-right sm:pt-1">
                      {item.tag}
                    </span>
                    <div className="flex-1 mt-2 sm:mt-0">
                      <h3 className="text-lg font-bold text-black group-hover:text-brand transition-colors duration-300 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mt-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
