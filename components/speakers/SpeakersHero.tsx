'use client'

import { useRef, useEffect } from "react"
import { ExternalLink } from "lucide-react"
import gsap from "gsap"

export function SpeakersHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLDivElement>(null)
  const line2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      
      tl.to(".hero-brand-line", {
        scaleX: 1,
        duration: 1.5,
        ease: "power4.inOut"
      })
      .fromTo(".char-mask", 
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.04, ease: "power4.out" },
        "-=0.8"
      )
      .fromTo(".hero-sub",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.9"
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative w-full h-screen pt-32 pb-24 md:pt-48 md:pb-32 px-6 flex flex-col justify-center items-center bg-black text-white overflow-hidden">

      {/* Premium Background Elements from About Route */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 left-0 right-0 h-[50vh] bg-linear-to-b from-brand/20 to-transparent" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10 flex flex-col items-center">
        {/* Accent Origin Line */}
        <div className="w-px h-16 bg-brand mb-8 hero-brand-line origin-top transform scale-y-0" />

        {/* Structural Text Matrix */}
        <div className="flex flex-col items-center text-center uppercase tracking-tight leading-[0.85] font-black w-full" style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}>
          
          <div className="overflow-hidden pb-4">
            <div ref={line1Ref} className="flex flex-wrap justify-center">
              {"MINDS BEHIND".split("").map((char, i) => (
                <span key={i} className={`char-mask inline-block ${char === " " ? "w-[0.3em]" : ""}`}>
                  {char}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden pb-4 text-brand">
            <div ref={line2Ref} className="flex flex-wrap justify-center">
              {"THE CONCLAVE".split("").map((char, i) => (
                <span key={i} className={`char-mask inline-block ${char === " " ? "w-[0.3em]" : ""}`}>
                  {char}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Supporting Deck */}
        <div className="mt-12 hero-sub flex flex-col items-center text-center gap-6 max-w-2xl">
          <p className="text-gray-300 font-medium tracking-wide uppercase text-sm md:text-base">
            Discover the visionaries, industry leaders, and pioneers shaping the future at Innovators Conclave 2026.
          </p>
          <div className="w-12 h-px bg-gray-700" />
          <p className="text-gray-500 text-xs tracking-widest uppercase flex items-center gap-2">
            Scroll to view roster <ExternalLink className="w-3 h-3" />
          </p>
        </div>

      </div>
    </section>
  )
}
