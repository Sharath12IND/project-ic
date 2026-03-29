'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const DAY_1 = [
  { time: '08:30 AM', title: 'Registration & Check-in', desc: 'Secure your spot and grab your participant kit.' },
  { time: '09:30 AM', title: 'Inauguration & Welcome', desc: 'Kickoff with the Organizing Committee and Sponsors.' },
  { time: '10:00 AM', title: 'Announcements', desc: 'Detailed briefing on track rules and submission criteria.' },
  { time: '10:30 AM', title: 'Team Formation', desc: 'Find teammates (if needed), arrange seating.' },
  { time: '11:00 AM', title: 'Mentorship Intro', desc: 'Meet track leads and mentors for guidance.' },
  { time: '11:30 AM', title: 'Ideation Phase', desc: 'Brainstorm, refine concepts, assign roles.' },
  { time: '01:00 PM', title: 'Lunch Break', desc: 'Buffet lunch with peers and mentors.' },
  { time: '02:00 PM', title: 'Core Development', desc: 'Build the MVP structure, intense coding begins.' },
  { time: '05:00 PM', title: 'First Evaluation', desc: 'Mentors review progress and track leads.' },
  { time: '08:00 PM', title: 'Dinner', desc: 'Buffet dinner and recap of the day.' },
  { time: '09:00 PM', title: 'Intensive Coding', desc: 'Debugging and feature integration into the night.' },
]

const DAY_2 = [
  { time: '12:00 AM', title: 'Midnight Sprint', desc: 'Overnight coding continues strictly.' },
  { time: '08:00 AM', title: 'Breakfast', desc: 'Fresh breakfast served for the survivors.' },
  { time: '09:00 AM', title: 'Finalize Prototyping', desc: 'Complete features, integrate APIs, prepare pitches.' },
  { time: '11:00 AM', title: 'Submission Portal', desc: 'Teams submit projects via the official portal.' },
  { time: '12:00 PM', title: 'Final Presentation', desc: '5-min showcase + 3-min Q&A per team.' },
  { time: '01:30 PM', title: 'Judges Deliberation', desc: 'Judges finalize scores across all tracks.' },
  { time: '03:00 PM', title: 'Awards Ceremony', desc: 'Winners announced, prize distribution.' },
]

function TimelineCard({ item }: { item: { time: string; title: string; desc: string } }) {
  return (
    <div className="w-[85vw] sm:w-[50vw] md:w-[40vw] lg:w-[30vw] xl:w-[26vw] shrink-0 group">
      <div className="bg-[#111] border border-white/10 hover:border-brand/40 hover:bg-white/3 hover:-translate-y-1 shadow-md hover:shadow-2xl transition-all duration-300 p-8 flex flex-col items-start relative h-[240px] justify-center">
        {/* Brutalist Corner Crosshairs */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <span className="text-brand font-black tracking-widest text-xs uppercase mb-3">{item.time}</span>
        <h3 className="text-xl font-black text-white mb-2 tracking-tight leading-tight group-hover:text-brand/80 transition-colors">{item.title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
      </div>
    </div>
  )
}

export function HackathonTimeline() {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.5 })

  // Day 1 refs — mirrors Highlights.tsx pattern exactly
  const day1ContainerRef = useRef<HTMLElement>(null)
  const day1StripRef = useRef<HTMLDivElement>(null)

  // Day 2 refs
  const day2ContainerRef = useRef<HTMLElement>(null)
  const day2StripRef = useRef<HTMLDivElement>(null)

  // Day 1 GSAP — exact same pattern as Highlights.tsx
  useGSAP(() => {
    if (!day1StripRef.current || !day1ContainerRef.current) return

    const tween = gsap.to(day1StripRef.current, {
      x: () => {
        const stripWidth = day1StripRef.current?.scrollWidth || 0
        const windowWidth = window.innerWidth
        return -(stripWidth - windowWidth)
      },
      ease: "none",
    })

    ScrollTrigger.create({
      trigger: day1ContainerRef.current,
      start: "center center",
      end: () => {
        const stripWidth = day1StripRef.current?.scrollWidth || 0
        const windowWidth = window.innerWidth
        return `+=${Math.abs(-(stripWidth - windowWidth)) * 1.5}`
      },
      pin: true,
      animation: tween,
      scrub: 1,
      invalidateOnRefresh: true,
    })

    return () => { tween.kill() }
  }, { scope: day1ContainerRef })

  // Day 2 GSAP — same pattern, scrolls right-to-left (card 1 appears first from right)
  useGSAP(() => {
    if (!day2StripRef.current || !day2ContainerRef.current) return

    const stripWidth = day2StripRef.current.scrollWidth
    const windowWidth = window.innerWidth

    // Start: strip is shifted left so Card 1 (far right of reversed flex) is just off-screen right
    gsap.set(day2StripRef.current, { x: -(stripWidth - windowWidth) })

    const tween = gsap.to(day2StripRef.current, {
      x: 0,
      ease: "none",
    })

    ScrollTrigger.create({
      trigger: day2ContainerRef.current,
      start: "center center",
      end: () => {
        return `+=${Math.abs(-(stripWidth - windowWidth)) * 1.5}`
      },
      pin: true,
      animation: tween,
      scrub: 1,
      invalidateOnRefresh: true,
    })

    return () => { tween.kill() }
  }, { scope: day2ContainerRef })

  return (
    <>
      {/* ─── HEADING ─── */}
      <section className="bg-black text-white w-full pt-24 pb-12 px-6">
        <div ref={headingRef} className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headingInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">The Agenda</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headingInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Event Timeline
          </motion.h2>
          <motion.p
            className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed mt-2 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Scroll through the complete 24-hour journey — Day 01 first, then Day 02.
          </motion.p>
        </div>
      </section>

      {/* ─── DAY 01 LABEL ─── */}
      <div className="bg-black w-full py-6 px-6 md:px-12">
        <div className="max-w-[93%] mx-auto">
          <span className="text-white/10 text-6xl md:text-8xl font-black tracking-tighter">DAY 01</span>
        </div>
      </div>

      {/* ─── DAY 1 HORIZONTAL SCROLL ─── */}
      <section ref={day1ContainerRef} className="bg-black py-8 w-full border-y border-white/5 overflow-hidden">
        <div className="flex flex-col gap-8 w-full">
          <div ref={day1StripRef} className="flex flex-row flex-nowrap gap-6 w-max">
            <div className="shrink-0 w-[7.5vw] sm:w-[25vw] md:w-[27.5vw] lg:w-[32.5vw] xl:w-[36vw]" />
            {DAY_1.map((item, i) => (
              <TimelineCard key={`d1-${i}`} item={item} />
            ))}
            <div className="shrink-0 w-[7.5vw] sm:w-[25vw] md:w-[27.5vw] lg:w-[32.5vw] xl:w-[36vw]" />
          </div>
        </div>
      </section>

      {/* ─── DAY 02 LABEL ─── */}
      <div className="bg-black w-full py-6 px-6 md:px-12">
        <div className="max-w-[93%] mx-auto flex justify-end">
          <span className="text-white/10 text-6xl md:text-8xl font-black tracking-tighter">DAY 02</span>
        </div>
      </div>

      {/* ─── DAY 2 HORIZONTAL SCROLL (reversed direction) ─── */}
      <section ref={day2ContainerRef} className="bg-black py-8 w-full border-y border-white/5 overflow-hidden">
        <div className="flex flex-col gap-8 w-full">
          <div ref={day2StripRef} className="flex flex-row flex-nowrap gap-6 w-max">
            <div className="shrink-0 w-[7.5vw] sm:w-[25vw] md:w-[27.5vw] lg:w-[32.5vw] xl:w-[36vw]" />
            {DAY_2.map((item, i) => (
              <TimelineCard key={`d2-${i}`} item={item} />
            ))}
            <div className="shrink-0 w-[7.5vw] sm:w-[25vw] md:w-[27.5vw] lg:w-[32.5vw] xl:w-[36vw]" />
          </div>
        </div>
      </section>

      {/* Bottom spacing */}
      <div className="bg-black w-full h-16" />
    </>
  )
}
