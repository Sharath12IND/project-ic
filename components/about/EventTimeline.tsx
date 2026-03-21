'use client'

import { useRef } from 'react'
import { CalendarDays, Code, Trophy } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const PROGRAM = [
  {
    day: 'Day 1',
    date: 'Oct 25, 2026',
    icon: CalendarDays,
    title: 'Kickoff & Ideation',
    desc: 'Attend the opening ceremony, receive problem statements, firm up your teams, and begin intensive brainstorming with direct mentor guidance.',
  },
  {
    day: 'Day 2',
    date: 'Oct 26, 2026',
    icon: Code,
    title: 'Development & Mentorship',
    desc: 'Deep immersive work on developing your solution. Benefit from continuous mentor support, expert technical workshops, and progress check-ins.',
  },
  {
    day: 'Day 3',
    date: 'Oct 27, 2026',
    icon: Trophy,
    title: 'Pitch & Awards',
    desc: 'Complete your project, refine your presentation, and pitch your solution to the judges for evaluation, seed capital awards, and incubation offers.',
  },
]

export function EventTimeline() {
  const container = useRef<HTMLDivElement>(null)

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
    const cards = gsap.utils.toArray('.timeline-item')
    cards.forEach((card: any) => {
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
    <section className="bg-[#f8f8f8] py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4">
          <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Event Format</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-tight tracking-tight">
            The 3-Day Innovation Journey
          </h2>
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
              const Icon = item.icon
              const isEven = i % 2 === 0

              return (
                <div key={i} className={`timeline-item flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Outer Content Area (Space for desktop layout matching) */}
                  <div className={`hidden md:block md:w-1/2 ${isEven ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                     <div className="flex flex-col gap-2">
                        <span className="text-brand font-bold uppercase tracking-wider text-sm">{item.date}</span>
                        <h3 className="text-2xl font-black text-black">{item.title}</h3>
                        <p className="text-gray-600 leading-relaxed mt-1">{item.desc}</p>
                     </div>
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-0 md:static md:w-auto flex justify-center w-[50px] md:px-6">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-brand shadow-lg flex items-center justify-center relative z-20">
                      <Icon size={20} className="text-brand" />
                    </div>
                  </div>

                  {/* Mobile Content Area (Also functions as desktop right-side) */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:hidden' : 'pr-12'}`}>
                    <div className="flex flex-col gap-2">
                        <span className="text-brand font-bold uppercase tracking-wider text-sm">{isEven ? item.date : ''}{!isEven && <span className="md:hidden">{item.date}</span>}</span>
                        <h3 className="text-2xl font-black text-black">{isEven ? item.title : ''}{!isEven && <span className="md:hidden">{item.title}</span>}</h3>
                        <p className="text-gray-600 leading-relaxed mt-1">{isEven ? item.desc : ''}{!isEven && <span className="md:hidden">{item.desc}</span>}</p>
                        
                        {/* Hidden text for symmetry on desktop so nothing renders here if not mobile and even */}
                        {!isEven && (
                          <div className="hidden md:flex flex-col gap-2">
                            <span className="text-brand font-bold uppercase tracking-wider text-sm">{item.date}</span>
                            <h3 className="text-2xl font-black text-black">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed mt-1">{item.desc}</p>
                          </div>
                        )}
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
