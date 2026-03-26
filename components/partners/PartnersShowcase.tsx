'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Extended partners data with categories and logos
const PARTNERS_DATA = {
  title: [
    { name: "BITS Pilani", logo: "/powered-by/3.png" },
  ],
  powered: [
    { name: "EtherWing", logo: "/powered-by/1.png" },
    { name: "Josalukas", logo: "/powered-by/2.png" },
    { name: "BITS", logo: "/powered-by/3.png" },
  ],
  strategic: [
    { name: "REVA University", logo: null },
    { name: "Mentisera", logo: null },
    { name: "ISRO", logo: null },
    { name: "DRDO", logo: null },
  ],
  industry: [
    { name: "Joy Alukkas Group", logo: null },
    { name: "Suchitra Group", logo: null },
    { name: "TCS", logo: null },
    { name: "Wadhwani Foundation", logo: null },
  ],
}

function PartnerCard({ partner, large = false }: { partner: { name: string; logo: string | null }; large?: boolean }) {
  return (
    <div 
      className={`partner-card bg-white border border-gray-200 flex items-center justify-center group hover:border-brand/50 hover:shadow-lg transition-all duration-300 ${large ? 'p-8 md:p-12' : 'p-6 md:p-8'}`}
    >
      {partner.logo ? (
        <div className={`relative ${large ? 'h-16 md:h-20 w-40 md:w-52' : 'h-10 md:h-14 w-28 md:w-36'} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}>
          <Image
            src={partner.logo}
            alt={partner.name}
            fill
            className="object-contain invert"
          />
        </div>
      ) : (
        <span className={`${large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'} font-black text-gray-300 uppercase tracking-wider group-hover:text-brand transition-colors duration-300`}>
          {partner.name}
        </span>
      )}
    </div>
  )
}

export function PartnersShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  useEffect(() => {
    if (!gridRef.current) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.partner-card')

      // Set initial state
      gsap.set(cards, {
        opacity: 0,
        y: 50,
        scale: 0.95,
      })

      // Animate cards with stagger when grid comes into view
      ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top bottom-=100',
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: {
              amount: 0.6,
              from: 'start',
            },
            ease: 'power3.out',
          })
        },
      })
    }, gridRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-surface py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="max-w-[93%] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto mb-20">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Our Partners</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Backed by Industry Leaders
          </motion.h2>
          
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Proudly supported by leading organizations committed to fostering innovation and empowering the next generation.
          </motion.p>
        </div>

        {/* Partners Grid */}
        <div ref={gridRef} className="space-y-12">
          
          {/* Title Partner */}
          <div>
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Title Partner
            </p>
            <div className="flex justify-center">
              {PARTNERS_DATA.title.map((partner, i) => (
                <PartnerCard key={i} partner={partner} large />
              ))}
            </div>
          </div>

          {/* Powered By */}
          <div>
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Powered By
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {PARTNERS_DATA.powered.map((partner, i) => (
                <PartnerCard key={i} partner={partner} />
              ))}
            </div>
          </div>

          {/* Strategic Partners */}
          <div>
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Strategic Partners
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {PARTNERS_DATA.strategic.map((partner, i) => (
                <PartnerCard key={i} partner={partner} />
              ))}
            </div>
          </div>

          {/* Industry Partners */}
          <div>
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Industry Partners
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {PARTNERS_DATA.industry.map((partner, i) => (
                <PartnerCard key={i} partner={partner} />
              ))}
            </div>
          </div>

        </div>

        {/* Become a Partner CTA */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gray-500 mb-4">Want to join these industry leaders?</p>
          <a
            href="mailto:secretariat@innovatorsconclave.org.in?subject=Partnership Inquiry - IC2026"
            className="inline-flex items-center gap-2 text-brand font-bold hover:underline"
          >
            Get in touch with our partnership team
            <span className="text-lg">→</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
