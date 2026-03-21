'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function AboutOverview() {
  const blockRef = useRef<HTMLElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLUListElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLDivElement>(null)

  // We need 12 images to correctly populate a 3-column grid mimicking the reference demo
  const gridItems = Array.from({ length: 12 }, (_, i) => `/stats-images/${(i % 9) + 1}.jpg`)

  useEffect(() => {
    if (!blockRef.current || !wrapperRef.current || !gridRef.current || !titleRef.current || !descRef.current) return

    const block = blockRef.current
    const wrapper = wrapperRef.current
    const grid = gridRef.current
    const title = titleRef.current
    const desc = descRef.current
    const items = gsap.utils.toArray('.gallery__item', grid) as HTMLElement[]

    // Init Content States
    gsap.set(desc, { opacity: 0, pointerEvents: "none" })
    
    // We emulate the title vertical centering shift the js script did:
    // This allows it to slide cleanly up when content is revealed.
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

    // 1. ADD PARALLAX ON SCROLL (Slides wrapper IN from top)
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
            start: "top 25%", // start a bit earlier for smoother flow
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
    zoomTimeline.to(grid, { scale: 2.05 }) // The massive scale-up
    zoomTimeline.to(columns[0], { xPercent: -40 }, "<") // Push left col left
    zoomTimeline.to(columns[2], { xPercent: 40 }, "<")  // Push right col right
    zoomTimeline.to(
        columns[1],
        {
            yPercent: (index) => (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 40,
            duration: 0.5,
            ease: "power1.inOut",
        },
        "-=0.5"
    ) // Slice center items vertically out of the way
    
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

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={blockRef} className="block block--main relative h-[425vh] bg-surface z-20">
      <div ref={wrapperRef} className="block__wrapper sticky top-0 w-full h-[100vh] overflow-hidden bg-surface px-[24px]">
        
        {/* Deep Content */}
        <div className="content relative flex flex-col items-center justify-center w-full h-[100vh] text-center z-10 px-4">
          <h2 ref={titleRef} className="content__title font-black text-black leading-[1.15] text-4xl md:text-7xl lg:text-[104px] tracking-tight md:max-w-5xl">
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
        <div className="gallery absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[736px] pointer-events-none">
          <ul ref={gridRef} className="gallery__grid grid grid-cols-3 gap-[32px] will-change-transform">
            {gridItems.map((src, i) => (
              <li key={i} className="gallery__item w-full aspect-square will-change-transform">
                <Image src={src} fill alt={`Grid ${i}`} className="gallery__image w-full h-full object-cover rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.15)] shadow-brand/10 border-4 border-white" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
