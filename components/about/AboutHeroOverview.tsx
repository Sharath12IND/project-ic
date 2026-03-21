'use client'

import { useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

export function AboutHeroOverview() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const blockRef = useRef<HTMLElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLUListElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLDivElement>(null)

  const gridItems = Array.from({ length: 12 }, (_, i) => `/stats-images/${(i % 9) + 1}.jpg`)

  useGSAP(() => {
    if (!blockRef.current || !wrapperRef.current || !gridRef.current || !titleRef.current || !descRef.current) return

    const block = blockRef.current
    const wrapper = wrapperRef.current
    const grid = gridRef.current
    const title = titleRef.current
    const desc = descRef.current
    const items = gsap.utils.toArray('.gallery__item', grid) as HTMLElement[]

    // Init Content States
    gsap.set(desc, { opacity: 0, pointerEvents: "none" })
    
    // Title vertical centering shift script 
    const titleParent = title.parentElement
    let titleOffsetY = 0
    if (titleParent) {
      const dy = (titleParent.offsetHeight - title.offsetHeight) / 2
      titleOffsetY = (dy / titleParent.offsetHeight) * 100
      gsap.set(title, { yPercent: titleOffsetY })
    }

    // Sort grid items into 3 columns
    const numColumns = 3
    const columns = Array.from({ length: numColumns }, () => [] as HTMLElement[])
    items.forEach((item, index) => {
        columns[index % numColumns].push(item)
    })

    // 1. ADD PARALLAX ON SCROLL (Slides wrapper IN from top correctly because Hero is right above it)
    gsap.from(wrapper, {
        yPercent: -100,
        ease: "none",
        scrollTrigger: {
            trigger: block,
            start: "top bottom",
            end: "top top",
            scrub: true,
        },
    })

    // 2. ANIMATE TITLE OPACITY AS BLOCK ENTERS
    gsap.from(title, {
        opacity: 0,
        duration: 0.7,
        ease: "power1.out",
        scrollTrigger: {
            trigger: block,
            start: "top 57%",
            toggleActions: "play none none reset",
        },
    })

    // 3. MASTER GRID ANIMATION SCROLL-TRIGGER
    const gridTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: block,
            start: "top 25%", 
            end: "bottom bottom",
            scrub: true,
        },
    })

    // Sub-timeline: Grid Reveal
    const revealTimeline = gsap.timeline()
    const wh = window.innerHeight
    const distanceY = wh - (wh - grid.offsetHeight) / 2

    columns.forEach((column, colIndex) => {
        const fromTop = colIndex % 2 === 0
        revealTimeline.from(
            column,
            {
                y: distanceY * (fromTop ? -1 : 1),
                stagger: { each: 0.06, from: fromTop ? "end" : "start" },
                ease: "power1.inOut",
            },
            "grid-reveal"
        )
    })
    gridTimeline.add(revealTimeline)

    // Sub-timeline: Grid Zoom
    const zoomTimeline = gsap.timeline({ defaults: { duration: 1, ease: "power3.inOut" } })
    zoomTimeline.to(grid, { scale: 2.05 })
    zoomTimeline.to(columns[0], { xPercent: -40 }, "<")
    zoomTimeline.to(columns[2], { xPercent: 40 }, "<")
    zoomTimeline.to(
        columns[1],
        {
            yPercent: (index) => (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 40,
            duration: 0.5,
            ease: "power1.inOut",
        },
        "-=0.5"
    )
    
    gridTimeline.add(zoomTimeline, "-=0.6")

    // Sub-timeline: Toggle Content
    gridTimeline.add(() => {
        const isScrollingDown = gridTimeline.scrollTrigger?.direction === 1
        
        gsap.timeline({ defaults: { overwrite: true } })
            .to(title, {
                yPercent: isScrollingDown ? 0 : titleOffsetY,
                duration: 0.7,
                ease: "power2.inOut",
            })
            .to(desc, {
                    opacity: isScrollingDown ? 1 : 0,
                    duration: 0.4,
                    ease: isScrollingDown ? "power1.inOut" : "power1.out",
                    pointerEvents: isScrollingDown ? "all" : "none",
                },
                isScrollingDown ? "-=90%" : "<"
            )
    }, "-=0.32")

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="w-full relative">
      
      {/* 1. HERO SECTION (block--intro) */}
      <section className="block block--intro relative w-full h-[100vh] flex items-center justify-center overflow-hidden bg-black z-30 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        
        {/* Premium Background Elements */}
        <div className="absolute inset-0 z-0">
           <div className="absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b from-[#5227FF]/20 to-transparent" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#5227FF] rounded-full blur-[150px] opacity-10" />
        </div>

        <div className="relative z-10 w-full max-w-[93%] mx-auto flex flex-col items-center justify-center text-center gap-6">
          
          <motion.div
             initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
             animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
             transition={{ duration: 1, ease: 'easeOut' }}
             className="px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
          >
             <span className="text-white font-bold tracking-[0.3em] uppercase text-sm md:text-base">6th Edition • 2026</span>
          </motion.div>

          <motion.h1 
             className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[1.1] tracking-tighter"
             initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
             animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
             transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Where Innovation <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">Meets Impact</span>
          </motion.h1>

          <motion.p 
             className="text-lg md:text-2xl text-white/60 max-w-3xl leading-relaxed mt-4 font-light"
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            Join the most influential innovators and entrepreneurs at India&apos;s premier platform for youth-led innovation.
          </motion.p>
          
        </div>
      </section>

      {/* 2. OVERVIEW SECTION (block--main) */}
      <section ref={blockRef} className="block block--main relative h-[425vh] bg-surface z-10">
        <div ref={wrapperRef} className="block__wrapper sticky top-0 w-full h-[100vh] overflow-hidden bg-surface px-[24px]">
          
          {/* Deep Content */}
          <div className="content relative flex flex-col items-center justify-center w-full h-[100vh] text-center z-10 px-4">
            <h2 ref={titleRef} className="content__title font-black text-black leading-[1.1] text-4xl md:text-6xl lg:text-[80px] tracking-tight md:max-w-4xl">
              Building the Future <br className="hidden md:block"/> Through Collaboration
            </h2>
            
            <div ref={descRef} className="content__description flex flex-col items-center mt-8 space-y-8">
              <p className="max-w-[455px] text-sm md:text-base leading-relaxed text-gray-700 uppercase font-medium">
                Innovators Conclave 2026 is a movement connecting student innovators to solve real-world challenges, launch disruptive ideas, and connect directly with mentors and investors.
              </p>
              <div className="flex gap-4 md:gap-12 text-black pt-4">
                <div className="flex flex-col items-center">
                   <span className="text-3xl md:text-5xl font-black">1000+</span>
                   <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand mt-1">Innovators</span>
                </div>
                <div className="flex flex-col items-center">
                   <span className="text-3xl md:text-5xl font-black">30+</span>
                   <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand mt-1">Speakers</span>
                </div>
                <div className="flex flex-col items-center">
                   <span className="text-3xl md:text-5xl font-black">50+</span>
                   <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand mt-1">Booths</span>
                </div>
              </div>
            </div>
          </div>

          {/* The Exact Codrops Grid Layout */}
          <div className="gallery absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] pointer-events-none">
            <ul ref={gridRef} className="gallery__grid grid grid-cols-3 gap-[24px] will-change-transform">
              {gridItems.map((src, i) => (
                <li key={i} className="gallery__item relative w-full aspect-square will-change-transform">
                  <Image src={src} fill alt={`Grid ${i}`} className="gallery__image w-full h-full object-cover rounded shadow-[0_20px_40px_rgba(0,0,0,0.1)] focus:outline-none" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </div>
  )
}
