'use client'

import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

interface TimelineEvent {
  time: string
  title: string
  desc: string
  tag?: string
}

const DAY_1: TimelineEvent[] = [
  { time: '08:00 – 09:30 AM', title: 'Registration & Check-in', desc: 'Participants arrive at the venue and complete registration, team confirmation, and seating allocation.', tag: 'Arrival' },
  { time: '09:30 – 09:45 AM', title: 'Inauguration', desc: 'Inauguration of Innovators Conclave Hackathon 2026 at JNTU Ananthapuram, Andhra Pradesh.', tag: 'Ceremony' },
  { time: '09:45 – 09:55 AM', title: 'Lamp Lighting', desc: 'Traditional lamp lighting ceremony at the venue.' },
  { time: '09:55 – 10:05 AM', title: 'Welcome Address', desc: 'Welcome address by the Chairman/President of the institute.' },
  { time: '10:05 – 10:15 AM', title: 'Felicitation', desc: 'Felicitation of dignitaries and evaluators.' },
  { time: '10:15 – 10:25 AM', title: 'Guest of Honor', desc: 'Speech by the Guest of Honor.' },
  { time: '10:25 – 10:35 AM', title: 'Chief Guest', desc: 'Speech by the Chief Guest at the venue.' },
  { time: '10:35 – 10:45 AM', title: 'Hackathon Briefing', desc: 'Briefing of hackathon rules, mentoring rounds, and the evaluation process.', tag: 'Important' },
  { time: '10:45 – 11:00 AM', title: 'Refreshments', desc: 'Refreshment break. Participants gather in their respective panels for the 36-hour hackathon.' },
  { time: '11:00 AM', title: 'Ideation & Coding Begins', desc: 'The hackathon clock starts. Teams begin ideation and building.', tag: 'Hackathon Start' },
  { time: '11:30 AM – 01:00 PM', title: 'First Mentoring Session', desc: '7–10 minutes per team. Evaluators and experts train teams. Minimum 3 judges per panel.', tag: 'Mentoring' },
  { time: '01:00 – 02:00 PM', title: 'Lunch', desc: 'Lunch break for all participants and mentors.' },
  { time: '06:00 – 08:30 PM', title: 'First Round of Evaluation', desc: 'Minimum 3 judges per panel, 7 minutes per team — 4 minutes presenting, 3 minutes Q&A.', tag: 'Evaluation' },
  { time: '08:30 – 09:00 PM', title: 'Dinner', desc: 'Dinner break.' },
  { time: '09:00 PM', title: 'Coding Resumes', desc: 'Teams resume development and implementation.' },
  { time: '12:00 – 12:15 AM', title: 'Midnight Energy Break', desc: 'Energy drink, juice, or equivalent provided to each individual team member.' },
]

const DAY_2: TimelineEvent[] = [
  { time: '12:00 – 02:00 AM', title: 'Recreational Activity', desc: 'Cultural programme — Karaoke, Singing, Dance, Zumba. Coding continues in parallel.', tag: 'Fun' },
  { time: '02:00 – 03:00 AM', title: 'Second Mentoring Session', desc: '7–10 minutes per team. Expert guidance on implementation strategy.', tag: 'Mentoring' },
  { time: '03:00 AM', title: 'Midnight Coding Resumes', desc: 'Deep focus coding phase through the night.' },
  { time: '06:00 – 07:30 AM', title: 'Breakfast', desc: 'Breakfast served for all participants.' },
  { time: '09:00 – 11:00 AM', title: 'Second Round of Evaluation', desc: 'Minimum 6 judges per panel evaluating implementation of ideas.', tag: 'Evaluation' },
  { time: '12:45 – 01:30 PM', title: 'Lunch', desc: 'Lunch break.' },
  { time: '01:30 PM', title: 'Coding Continues', desc: 'Final stretch of development and polishing.' },
  { time: '05:30 PM', title: 'Coding Stops', desc: 'All coding activity must cease. Final submissions locked.', tag: 'Deadline' },
  { time: '05:30 – 07:00 PM', title: 'Final Round of Evaluation', desc: 'Minimum 3 judges per panel. Final evaluation of complete solutions.', tag: 'Final Evaluation' },
  { time: '07:00 – 07:10 PM', title: 'Result Finalization', desc: 'Judges deliberate in a separate hall. Internal discussion and team shortlisting.' },
  { time: '07:20 – 08:00 PM', title: 'Valedictory & Prize Distribution', desc: 'Valedictory session, prize distribution ceremony. Participants depart.', tag: 'Awards' },
]

export function HackathonTimeline() {
  const [activeDay, setActiveDay] = useState<1 | 2>(1)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const timelineRef = useRef<HTMLDivElement>(null)

  const events = activeDay === 1 ? DAY_1 : DAY_2

  // GSAP scroll-driven progress line + node entrance
  useGSAP(() => {
    if (!timelineRef.current) return

    // Reset progress line on day change
    gsap.set('.hackathon-progress-line', { height: 0 })

    gsap.to('.hackathon-progress-line', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      }
    })

    // Animate nodes in with stagger
    const nodes = gsap.utils.toArray('.hackathon-timeline-node') as HTMLElement[]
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

  }, { scope: timelineRef, dependencies: [activeDay], revertOnUpdate: true })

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
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">The Agenda</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            36-Hour Event Timeline
          </motion.h2>
          <motion.p
            className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed mt-2 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Every minute of the hackathon, meticulously planned. Switch between days to explore the full agenda.
          </motion.p>
        </div>

        {/* Day Switcher Tabs */}
        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button
            onClick={() => setActiveDay(1)}
            className={`relative px-8 py-4 font-black tracking-widest text-sm uppercase transition-all duration-300 border cursor-pointer ${
              activeDay === 1
                ? 'bg-brand text-white border-brand shadow-[0_0_30px_rgba(82,39,255,0.3)]'
                : 'bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white'
            }`}
          >
            Day 01
            <span className="block text-[10px] font-medium tracking-normal normal-case mt-1 opacity-70">24th Oct 2026</span>
          </button>
          <button
            onClick={() => setActiveDay(2)}
            className={`relative px-8 py-4 font-black tracking-widest text-sm uppercase transition-all duration-300 border cursor-pointer ${
              activeDay === 2
                ? 'bg-brand text-white border-brand shadow-[0_0_30px_rgba(82,39,255,0.3)]'
                : 'bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white'
            }`}
          >
            Day 02
            <span className="block text-[10px] font-medium tracking-normal normal-case mt-1 opacity-70">25th Oct 2026</span>
          </button>
        </motion.div>

        {/* Timeline Container */}
        <div ref={timelineRef} key={activeDay} className="relative w-full py-6">

          {/* Background Line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-white/10 rounded-full" />

          {/* Glowing Progress Line */}
          <div className="hackathon-progress-line absolute left-[22px] top-0 w-[4px] bg-brand shadow-[0_0_15px_rgba(82,39,255,0.6)] rounded-full h-0 z-10 origin-top" />

          {/* Events */}
          <div className="flex flex-col gap-0 relative z-20">
            {events.map((item, i) => (
              <div
                key={`${activeDay}-${i}`}
                className="hackathon-timeline-node flex items-start gap-6 group"
              >
                {/* Node Dot */}
                <div className="flex flex-col items-center shrink-0 pt-6">
                  <div className={`w-[12px] h-[12px] rounded-full border-2 relative z-20 transition-all duration-300 ${
                    item.tag
                      ? 'bg-brand border-brand shadow-[0_0_10px_rgba(82,39,255,0.5)]'
                      : 'bg-[#111] border-white/30 group-hover:border-brand group-hover:bg-brand/20'
                  }`} />
                </div>

                {/* Content */}
                <div className="flex-1 border-b border-white/5 py-6 group-hover:border-white/15 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8">
                    {/* Time */}
                    <span className="text-brand font-black tracking-wider text-xs uppercase shrink-0 sm:w-[180px] sm:text-right sm:pt-1">
                      {item.time}
                    </span>

                    {/* Details */}
                    <div className="flex-1 mt-2 sm:mt-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-lg font-bold text-white group-hover:text-brand/90 transition-colors duration-300 leading-tight">
                          {item.title}
                        </h3>
                        {item.tag && (
                          <span className="text-[10px] font-black tracking-widest uppercase text-brand bg-brand/10 border border-brand/20 px-3 py-1">
                            {item.tag}
                          </span>
                        )}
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

      </div>
    </section>
  )
}
