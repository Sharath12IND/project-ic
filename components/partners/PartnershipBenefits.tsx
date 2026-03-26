'use client'

import { motion, useScroll, useTransform, MotionValue } from 'motion/react'
import { useRef } from 'react'

const BENEFITS = [
  {
    title: 'Brand Visibility',
    desc: 'Showcase your brand to 1000+ innovators, entrepreneurs, and industry leaders. Get featured on our marketing materials, website, and event collateral.',
    features: ['Logo on event website', 'Branding on event banners', 'Social media mentions'],
  },
  {
    title: 'Networking Opportunities',
    desc: 'Connect with potential clients, partners, and industry leaders. Participate in exclusive networking sessions designed for partners.',
    features: ['VIP networking sessions', 'One-on-one meetings', "Partner's lounge access"],
  },
  {
    title: 'Content & Thought Leadership',
    desc: 'Showcase your expertise through speaking opportunities, panel discussions, and exclusive content creation and distribution.',
    features: ['Speaking opportunities', 'Workshop facilitation', 'Content distribution'],
  },
  {
    title: 'Exhibition Opportunity',
    desc: 'Showcase your products or services with a premium exhibition booth at IC2026. Connect with potential clients in our vibrant exhibition area.',
    features: ['Prime booth locations', 'Foot traffic exposure', 'Lead generation'],
  },
]

function BenefitCard({
  benefit,
  i,
  opacity,
  x,
  y
}: {
  benefit: typeof BENEFITS[0]
  i: number
  opacity: MotionValue<number>
  x: MotionValue<number>
  y: MotionValue<number>
}) {
  return (
    <motion.div 
      style={{ opacity, x, y }}
      className="relative group h-full z-0 hover:z-20"
    >
      <div className="relative h-full bg-white hover:bg-brand/5 border border-gray-200 shadow-xl group-hover:shadow-2xl group-hover:border-brand/40 transition-transform duration-500 overflow-visible p-0 rounded-none transform group-hover:-translate-y-1">
        {/* Brutalist Corner Crosshairs */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="relative z-10 p-8 md:p-10 flex flex-col gap-6 pointer-events-none group-hover:pointer-events-auto h-full">
          {/* Number + Accent */}
          <div className="flex items-center justify-between">
            <span className="text-6xl font-black text-gray-200 group-hover:text-brand/30 transition-colors duration-300">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="w-3 h-3 bg-brand rotate-45 group-hover:rotate-90 transition-transform duration-500" />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-4 flex-1">
            <h3 className="text-2xl font-bold text-black tracking-tight">{benefit.title}</h3>
            <p className="text-gray-600 leading-relaxed mb-4 group-hover:text-gray-800 transition-colors">{benefit.desc}</p>
            
            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {benefit.features.map((feature, j) => (
                <span 
                  key={j} 
                  className="text-xs font-bold tracking-wide uppercase px-3 py-1.5 bg-gray-100 text-gray-600 group-hover:bg-brand group-hover:text-white transition-colors duration-300"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function PartnershipBenefits() {
  const containerRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  // Tie the animations strictly to the scroll position of the grid
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 85%", "start 20%"]
  })

  // Row 1 (Index 0, 1) - Animates primarily very fast early on
  const opacityRow1 = useTransform(scrollYProgress, [0, 0.6], [0, 1])
  const xLeftRow1 = useTransform(scrollYProgress, [0, 0.8], [-250, 0])
  const xRightRow1 = useTransform(scrollYProgress, [0, 0.8], [250, 0])
  const yRow1 = useTransform(scrollYProgress, [0, 1], [150, 0])

  // Row 2 (Index 2, 3) - Follows up closely staggered behind Row 1
  const opacityRow2 = useTransform(scrollYProgress, [0.3, 0.9], [0, 1])
  const xLeftRow2 = useTransform(scrollYProgress, [0.3, 1], [-250, 0])
  const xRightRow2 = useTransform(scrollYProgress, [0.3, 1], [250, 0])
  const yRow2 = useTransform(scrollYProgress, [0.2, 1], [150, 0])

  const getTransforms = (i: number) => {
    if (i === 0) return { opacity: opacityRow1, x: xLeftRow1, y: yRow1 }
    if (i === 1) return { opacity: opacityRow1, x: xRightRow1, y: yRow1 }
    if (i === 2) return { opacity: opacityRow2, x: xLeftRow2, y: yRow2 }
    return { opacity: opacityRow2, x: xRightRow2, y: yRow2 }
  }

  return (
    <section ref={containerRef} className="bg-surface py-24 px-6 md:px-12 w-full border-y border-gray-200 overflow-hidden">
      <div className="max-w-[93%] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto mb-20">
          <motion.div
            className="inline-flex items-center gap-3 origin-center"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Why Partner</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] as const }}
          >
            Unlock Unparalleled Value
          </motion.h2>
          
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Partnering with Innovators Conclave 2026 offers numerous benefits to organizations looking to expand their reach and connect with the next generation.
          </motion.p>
        </div>

        {/* Benefits Grid - Bound by Scroll Progress */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch relative pb-12">
          {BENEFITS.map((benefit, i) => {
            const transforms = getTransforms(i)
            return (
              <BenefitCard 
                key={i} 
                i={i}
                benefit={benefit}
                opacity={transforms.opacity}
                x={transforms.x}
                y={transforms.y}
              />
            )
          })}
        </div>

      </div>
    </section>
  )
}
