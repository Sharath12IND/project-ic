'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const PROCESS_STEPS = [
  {
    title: 'Idea Presentation',
    desc: 'Each student or team will be given an opportunity to explain their idea or model to the evaluators.',
    tag: 'Start',
  },
  {
    title: 'Evaluator Interaction',
    desc: 'Evaluators will visit the students and interact with them in a friendly and encouraging manner.',
    tag: 'Interactive',
  },
  {
    title: 'Simple Questions',
    desc: 'Students will be asked simple questions to understand: What the idea is, Why it is useful, and How it can help society.',
    tag: 'Q&A',
  },
  {
    title: 'Multilingual Support',
    desc: 'Students may explain their ideas in English, Telugu, or Hindi. Language will not affect evaluation.',
    tag: 'Inclusive',
  },
]

const EVALUATION_CRITERIA = [
  'Clarity of understanding',
  'Original thinking',
  'Practical usefulness',
  'Effort and confidence in explanation',
]

export function SchoolInnovationProcess() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const timelineRef = useRef<HTMLDivElement>(null)
  const evalRef = useRef<HTMLDivElement>(null)
  const evalInView = useInView(evalRef, { once: true, amount: 0.3 })

  useGSAP(() => {
    if (!timelineRef.current) return

    gsap.set('.schoolprocess-progress-line', { height: 0 })

    gsap.to('.schoolprocess-progress-line', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      }
    })

    const nodes = gsap.utils.toArray('.schoolprocess-node') as HTMLElement[]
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
    <>
      {/* Process Timeline — Light */}
      <section className="bg-surface text-black py-24 px-6 md:px-12 w-full border-y border-gray-200 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col gap-16">

          <div ref={headerRef} className="flex flex-col items-center text-center gap-4">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={headerInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Student-Friendly</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2
              className="text-3xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Presentation Process
            </motion.h2>
            <motion.p
              className="text-gray-600 text-lg md:text-xl max-w-2xl leading-relaxed mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              A friendly, encouraging process designed to help students showcase their ideas without pressure.
            </motion.p>
          </div>

          <div ref={timelineRef} className="relative w-full py-6">
            <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gray-200 rounded-full" />
            <div className="schoolprocess-progress-line absolute left-[22px] top-0 w-[4px] bg-brand shadow-[0_0_15px_rgba(82,39,255,0.4)] rounded-full h-0 z-10 origin-top" />

            <div className="flex flex-col gap-0 relative z-20">
              {PROCESS_STEPS.map((item, i) => (
                <div
                  key={i}
                  className="schoolprocess-node flex items-start gap-6 group"
                >
                  <div className="flex flex-col items-center shrink-0 pt-6">
                    <div className="w-[12px] h-[12px] rounded-full border-2 relative z-20 transition-all duration-300 bg-brand border-brand shadow-[0_0_10px_rgba(82,39,255,0.4)]" />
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

      {/* Evaluation Method — Also Light (white bg for variety) */}
      <section className="bg-white text-black py-24 px-6 md:px-12 w-full border-b border-gray-200 relative z-10">
        <div ref={evalRef} className="max-w-5xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-4">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={evalInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Fair & Encouraging</span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2
              className="text-3xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={evalInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Evaluation Method
            </motion.h2>
            <motion.p
              className="text-gray-500 text-lg md:text-xl max-w-2xl leading-relaxed mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={evalInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              No marks for expensive materials, English fluency, or coaching background. The focus is on learning and participation, not competition pressure.
            </motion.p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={evalInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            {EVALUATION_CRITERIA.map((criteria, i) => (
              <div key={i} className="border border-gray-200 bg-surface p-6 flex items-center gap-4 group hover:border-brand/50 transition-all duration-500 hover:bg-brand/5">
                <span className="text-3xl font-black text-gray-200 group-hover:text-brand transition-colors duration-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-black font-medium text-sm">{criteria}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
