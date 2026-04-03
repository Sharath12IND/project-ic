'use client'

import { motion, useScroll, useTransform, MotionValue } from 'motion/react'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { CardSpotlight } from "@/components/ui/card-spotlight"

// Features mapped meticulously to match light theme aesthetic
const TIERS = [
  {
    name: "Platinum",
    slug: "platinum",
    price: "₹5 Lakhs",
    offset: "mt-0 h-full",
    accent: "bg-brand",
    hoverBorder: "group-hover:border-brand",
    canvasColors: [[0, 102, 255], [59, 130, 246]], // Brand Blue
    featured: true,
    features: [
      "Title Partnership (Powered by...)",
      "Inaugural Keynote speaking slot",
      "Prime location Premium stall",
      "Exclusive media & press coverage",
      "10 VIP invitations",
      "Networking Dinner Recognition"
    ]
  },
  {
    name: "Gold",
    slug: "gold",
    price: "₹3 Lakhs",
    offset: "mt-0 h-full",
    accent: "bg-amber-400",
    hoverBorder: "group-hover:border-amber-800",
    canvasColors: [[251, 191, 36], [252, 211, 77]], // Amber/Gold
    features: [
      "Co-branding placement",
      "Logo on major physical materials",
      "Dedicated exhibitor stall",
      "Featured media mention",
      "6 VIP invitations",
      "Valedictory Felicitation"
    ]
  },
  {
    name: "Silver",
    slug: "silver",
    price: "₹2 Lakhs",
    offset: "mt-0 h-full",
    accent: "bg-gray-400",
    hoverBorder: "group-hover:border-gray-400",
    canvasColors: [[156, 163, 175], [209, 213, 219]], // Gray/Silver
    features: [
      "Logo visibility on selected banners",
      "Standard exhibitor stall",
      "3 VIP invitations",
      "Digital sponsorship acknowledgment",
      "Stage mention & Certificate",
    ]
  }
]

interface Tier {
  name: string
  slug: string
  price: string
  offset: string
  accent: string
  hoverBorder: string
  canvasColors: number[][]
  features: string[]
  featured?: boolean
}

function TierCard({ tier, opacity, x, y }: { tier: Tier, opacity: MotionValue<number>, x: MotionValue<number>, y: MotionValue<number> }) {
  return (
    <motion.div
      style={{ opacity, x, y }}
      className={`relative group h-full ${tier.offset} z-0 hover:z-20`}
    >
      <CardSpotlight
        className={`relative h-full bg-white border border-gray-200 ${tier.featured ? 'shadow-2xl' : 'shadow-xl'} ${tier.hoverBorder} transition-colors duration-500 overflow-visible p-0 rounded-none`}
        color="rgba(255, 255, 255, 0.5)" // Light tint so canvas effect shines through cleanly
        colors={tier.canvasColors}
        fullReveal={true}
      >
        {/* Brutalist Corner Crosshairs for ALL cards (Hidden natively, reveal on hover) */}
        <>
          <div className={`absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 ${tier.hoverBorder.replace('group-hover:border', 'border')} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
          <div className={`absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 ${tier.hoverBorder.replace('group-hover:border', 'border')} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
          <div className={`absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 ${tier.hoverBorder.replace('group-hover:border', 'border')} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
          <div className={`absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 ${tier.hoverBorder.replace('group-hover:border', 'border')} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
        </>
        
      <div className="relative z-10 p-8 md:p-10 flex flex-col h-full pointer-events-none group-hover:pointer-events-auto">
        {/* Tier Badge */}
        <div className="flex justify-between items-start mb-12">
          <h3 className="text-3xl font-black text-black tracking-tight">{tier.name}</h3>
          <span className={`w-3 h-3 ${tier.accent} rotate-45 group-hover:rotate-90 transition-transform duration-500`} />
        </div>

        {/* Price */}
        <div className="mb-10">
          <div className="text-4xl lg:text-5xl font-black text-black tracking-tighter mb-2">
            {tier.price}
          </div>
          <div className="text-gray-500 font-medium text-sm tracking-wide">+ 18% GST</div>
        </div>

        <div className="w-full h-px bg-gray-200 mb-10 group-hover:bg-brand/20 transition-colors duration-500" />

        {/* Features */}
        <ul className="flex flex-col gap-6 mb-10 relative z-10">
          {tier.features.map((feat, j) => (
            <li key={j} className="flex items-start gap-4">
              <div className={`mt-1 shrink-0 ${tier.featured ? 'text-brand' : 'text-gray-400 group-hover:text-black'} transition-colors duration-300`}>
                <Check strokeWidth={3} className="w-4 h-4" />
              </div>
              <span className="text-gray-600 font-medium leading-snug group-hover:text-black transition-colors duration-300">
                {feat}
              </span>
            </li>
          ))}
        </ul>

        {/* Secure CTA */}
        <Link
          href={`/register/sponsor?tier=${tier.slug}`}
          className={`w-full py-5 flex items-center justify-center gap-3 font-bold text-sm tracking-widest uppercase transition-all duration-300 relative z-20 group/btn cursor-pointer bg-brand text-white hover:brightness-90`}
        >
          Secure Tier
          <ArrowRight strokeWidth={3} className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
      </CardSpotlight>
    </motion.div>
  )
}

export function SponsorshipSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  // Tie the matrix assembly exactly to the inner grid to trigger earlier
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 85%", "start 40%"]
  })

  // Mathematical Assembly Values:
  // Center (Platinum) extrudes straight upwards
  const opacityCenter = useTransform(scrollYProgress, [0, 1], [0, 1])
  const yCenter = useTransform(scrollYProgress, [0, 1], [300, 0])
  const xCenter = useTransform(scrollYProgress, [0, 1], [0, 0])

  // Left (Silver) clamps horizontally inward
  const opacityLeft = useTransform(scrollYProgress, [0, 0.8], [0, 1])
  const yLeft = useTransform(scrollYProgress, [0, 1], [0, 0])
  const xLeft = useTransform(scrollYProgress, [0, 1], [-250, 0])

  // Right (Gold) clamps horizontally inward
  const opacityRight = useTransform(scrollYProgress, [0, 0.8], [0, 1])
  const yRight = useTransform(scrollYProgress, [0, 1], [0, 0])
  const xRight = useTransform(scrollYProgress, [0, 1], [250, 0])

  const getTransforms = (i: number) => {
    if (i === 1) return { opacity: opacityCenter, x: xCenter, y: yCenter }
    if (i === 0) return { opacity: opacityLeft, x: xLeft, y: yLeft }
    return { opacity: opacityRight, x: xRight, y: yRight }
  }

  return (
    <section 
      ref={containerRef} 
      className="bg-surface relative w-full py-24 font-sans border-y border-gray-200 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Architectural Header */}
        <div className="flex flex-col items-center text-center mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand font-bold tracking-[0.2em] uppercase text-sm">Partnership</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-black tracking-tight mb-6"
          >
            Scale Your Impact.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Showcase your brand to 1000+ innovators and align with India&apos;s premier youth innovation platform.
          </motion.p>
        </div>

        {/* Brutalist Ascending Pedestal Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 items-stretch relative pb-12">
          
          {TIERS.map((tier, i) => {
            const transforms = getTransforms(i)
            return (
              <TierCard 
                key={tier.name}
                tier={tier}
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
