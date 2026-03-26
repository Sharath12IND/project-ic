'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useEffect } from 'react'
import { CardSpotlight } from "@/components/ui/card-spotlight"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BENEFITS = [
  {
    title: 'Brand Visibility',
    desc: 'Showcase your brand to 1000+ innovators, entrepreneurs, and industry leaders. Get featured on our marketing materials, website, and event collateral.',
    features: ['Logo on event website', 'Branding on event banners', 'Social media mentions'],
    canvasColors: [[59, 130, 246], [99, 102, 241]],
  },
  {
    title: 'Networking Opportunities',
    desc: 'Connect with potential clients, partners, and industry leaders. Participate in exclusive networking sessions designed for partners.',
    features: ['VIP networking sessions', 'One-on-one meetings', "Partner's lounge access"],
    canvasColors: [[59, 130, 246], [99, 102, 241]],
  },
  {
    title: 'Content & Thought Leadership',
    desc: 'Showcase your expertise through speaking opportunities, panel discussions, and exclusive content creation and distribution.',
    features: ['Speaking opportunities', 'Workshop facilitation', 'Content distribution'],
    canvasColors: [[59, 130, 246], [99, 102, 241]],
  },
  {
    title: 'Exhibition Opportunity',
    desc: 'Showcase your products or services with a premium exhibition booth at IC2026. Connect with potential clients in our vibrant exhibition area.',
    features: ['Prime booth locations', 'Foot traffic exposure', 'Lead generation'],
    canvasColors: [[59, 130, 246], [99, 102, 241]],
  },
]

export function PartnershipBenefits() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 })

  useEffect(() => {
    if (!gridRef.current) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.benefit-card')

      // Set initial state
      gsap.set(cards, {
        opacity: 0,
        y: 60,
        scale: 0.95,
      })

      // Animate cards with stagger when grid comes into view
      ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top bottom-=150',
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: {
              amount: 0.4,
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
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Why Partner</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Unlock Unparalleled Value
          </motion.h2>
          
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Partnering with Innovators Conclave 2026 offers numerous benefits to organizations looking to expand their reach and connect with the next generation.
          </motion.p>
        </div>

        {/* Benefits Grid - Spotlight Cards with GSAP */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {BENEFITS.map((benefit, i) => (
            <div 
              key={i} 
              className="benefit-card relative group h-full"
            >
              <CardSpotlight
                className="relative h-full bg-white border border-gray-200 shadow-xl group-hover:border-brand/30 transition-colors duration-500 overflow-visible p-0 rounded-none"
                color="rgba(255, 255, 255, 0.5)"
                colors={benefit.canvasColors}
                fullReveal={true}
              >
                {/* Brutalist Corner Crosshairs */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 p-8 md:p-10 flex flex-col gap-6 pointer-events-none group-hover:pointer-events-auto">
                  {/* Number + Accent */}
                  <div className="flex items-center justify-between">
                    <span className="text-6xl font-black text-gray-100 group-hover:text-brand/20 transition-colors duration-300">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="w-3 h-3 bg-brand rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-4">
                    <h3 className="text-2xl font-bold text-black tracking-tight">{benefit.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{benefit.desc}</p>
                    
                    {/* Feature Pills */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {benefit.features.map((feature, j) => (
                        <span 
                          key={j} 
                          className="text-xs font-bold tracking-wide uppercase px-3 py-1.5 bg-gray-100 text-gray-600 group-hover:bg-brand/10 group-hover:text-brand transition-colors duration-300"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardSpotlight>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
