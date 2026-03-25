'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

// Extended partners data with categories and logos
// Note: Some logos may be white on transparent, so we use dark backgrounds for visibility
const PARTNERS_DATA = {
  title: [
    { name: "BITS Pilani", logo: null }, // Logo file doesn't exist, use text fallback
  ],
  powered: [
    { name: "T-Works", logo: "/powered-by/1.png" },
    { name: "MSME", logo: "/powered-by/2.png" },
    { name: "Startup India", logo: "/powered-by/3.png" },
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

function PartnerCard({ partner, large = false, index = 0 }: { partner: { name: string; logo: string | null }; large?: boolean; index?: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (!cardRef.current) return
    
    const card = cardRef.current
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      const rotateX = (y - centerY) / 20
      const rotateY = (centerX - x) / 20
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 500,
      })
    }
    
    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      })
    }
    
    card.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)
    
    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.1,
        ease: [0.19, 1, 0.22, 1] 
      }}
      className={`${partner.logo ? 'bg-black' : 'bg-white'} border border-gray-200 flex items-center justify-center group hover:border-brand/50 hover:shadow-2xl transition-all duration-300 ${large ? 'p-8 md:p-12' : 'p-6 md:p-8'}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {partner.logo ? (
        <div className={`relative ${large ? 'h-16 md:h-20 w-40 md:w-52' : 'h-10 md:h-14 w-28 md:w-36'} opacity-70 group-hover:opacity-100 transition-opacity duration-300`}>
          <Image
            src={partner.logo}
            alt={partner.name}
            fill
            className="object-contain brightness-100 contrast-100"
          />
        </div>
      ) : (
        <span className={`${large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'} font-black text-gray-300 uppercase tracking-wider group-hover:text-brand transition-colors duration-300`}>
          {partner.name}
        </span>
      )}
    </motion.div>
  )
}

export function PartnersShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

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

        {/* Title Partner */}
        <div className="mb-12">
          <motion.p 
            className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Title Partner
          </motion.p>
          <div className="flex justify-center">
            {PARTNERS_DATA.title.map((partner, i) => (
              <PartnerCard key={i} partner={partner} large index={i} />
            ))}
          </div>
        </div>

        {/* Powered By */}
        <div className="mb-12">
          <motion.p 
            className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            Powered By
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {PARTNERS_DATA.powered.map((partner, i) => (
              <PartnerCard key={i} partner={partner} index={i} />
            ))}
          </div>
        </div>

        {/* Strategic Partners */}
        <div className="mb-12">
          <motion.p 
            className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            Strategic Partners
          </motion.p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {PARTNERS_DATA.strategic.map((partner, i) => (
              <PartnerCard key={i} partner={partner} index={i} />
            ))}
          </div>
        </div>

        {/* Industry Partners */}
        <div>
          <motion.p 
            className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            Industry Partners
          </motion.p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {PARTNERS_DATA.industry.map((partner, i) => (
              <PartnerCard key={i} partner={partner} index={i} />
            ))}
          </div>
        </div>

        {/* Become a Partner CTA */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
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
