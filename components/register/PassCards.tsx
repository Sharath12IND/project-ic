'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'motion/react'
import {
  ArrowRight,
  Code2,
  Rocket,
  GraduationCap,
  Users,
  Eye,
  Radio,
  LayoutGrid,
  Zap,
  Crown,
} from 'lucide-react'

const INDIVIDUAL_PASSES = [
  {
    slug: 'hackathon',
    icon: Code2,
    label: 'Hackathon Participant',
    price: '₹1,000',
    priceSuffix: '/ person',
    features: [
      'Participation in hackathon',
      'Mentorship sessions',
      'Access to general sessions & expo',
      'Team size: 2–4 members',
    ],
    note: 'Each team member must register & pay separately',
    featured: true,
  },
  {
    slug: 'startup',
    icon: Rocket,
    label: 'Startup Pass',
    price: '₹1,200',
    priceSuffix: '/ person',
    features: [
      'Structured startup pitch opportunity',
      'Interaction with mentors & experts',
      'Eligibility for incubation linkage',
      'Slots limited & subject to screening',
    ],
    note: 'Startup Expo selection (top 20) included',
    featured: false,
  },
  {
    slug: 'school',
    icon: GraduationCap,
    label: 'School Student Pass',
    price: '₹500',
    priceSuffix: '',
    features: [
      'School Innovation Expo & Pitch',
      'Certificate of participation',
      'National-level exposure',
      'Classes 6–10',
    ],
    note: null,
    featured: false,
  },
  {
    slug: 'delegate',
    icon: Users,
    label: 'Delegate Pass',
    price: '₹1,200',
    priceSuffix: '',
    features: [
      'All keynote sessions & panels',
      'Entry to Innovation & Tech Expo',
      'Networking sessions',
      'For students & professionals',
    ],
    note: null,
    featured: false,
  },
  {
    slug: 'visitor',
    icon: Eye,
    label: 'Visitor Pass',
    price: '₹800',
    priceSuffix: '',
    features: [
      'Access to expo area',
      'Selected sessions',
      'Explore the event',
    ],
    note: null,
    featured: false,
  },
  {
    slug: 'media',
    icon: Radio,
    label: 'Media Pass',
    price: 'Free',
    priceSuffix: '',
    features: [
      'Access to coverage areas',
      'Press interactions',
      'Complimentary for media professionals',
    ],
    note: 'Subject to verification',
    featured: false,
  },
]

const STALL_TYPES = [
  {
    slug: 'premium',
    icon: Crown,
    label: 'Premium Stall',
    price: '₹9,440',
    priceSuffix: 'incl. GST',
    basePrice: '₹8,000 + 18% GST',
    features: [
      'Prime location with higher visibility',
      'Electricity for demos & displays',
      'Premium branding placement',
      'Priority allocation',
    ],
    featured: true,
  },
  {
    slug: 'powered',
    icon: Zap,
    label: 'Powered Stall',
    price: '₹7,670',
    priceSuffix: 'incl. GST',
    basePrice: '₹6,500 + 18% GST',
    features: [
      'Standard exhibition space',
      'Electricity for demos & displays',
      'Standard branding placement',
    ],
    featured: false,
  },
  {
    slug: 'standard',
    icon: LayoutGrid,
    label: 'Standard Stall',
    price: '₹5,900',
    priceSuffix: 'incl. GST',
    basePrice: '₹5,000 + 18% GST',
    features: [
      'Basic exhibition space',
      'Standard setup included',
      'Ideal for first-time exhibitors',
    ],
    featured: false,
  },
]

export function PassCards() {
  const individualRef = useRef<HTMLDivElement>(null)
  const individualInView = useInView(individualRef, { once: true, amount: 0.05 })
  const stallRef = useRef<HTMLDivElement>(null)
  const stallInView = useInView(stallRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* Individual Passes */}
      <section className="bg-surface py-20 md:py-24 px-6 md:px-12 border-b border-gray-200">
        <div ref={individualRef} className="max-w-360 mx-auto">
          <motion.div
            className="flex flex-col gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={individualInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand text-xs font-black tracking-[0.2em] uppercase">
              Individual Registrations
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-black tracking-tight">
              Event Passes
            </h2>
            <p className="text-gray-500 text-base max-w-xl mt-1">
              Each pass is per individual. Team members must register separately.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
            {INDIVIDUAL_PASSES.map((pass, i) => {
              const Icon = pass.icon
              return (
                <motion.div
                  key={pass.slug}
                  className={`bg-white border border-gray-200 p-8 flex flex-col gap-5 group hover:bg-brand transition-colors duration-500 ${
                    pass.featured ? 'border-brand/30' : ''
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={individualInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="text-brand group-hover:text-white transition-colors duration-500"
                    />
                    {pass.featured && (
                      <span className="text-[0.6rem] font-black tracking-widest uppercase bg-brand/10 text-brand px-2 py-0.5 group-hover:bg-white/20 group-hover:text-white transition-colors duration-500">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-black text-black group-hover:text-white transition-colors duration-500">
                      {pass.label}
                    </h3>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-black text-brand group-hover:text-white transition-colors duration-500">
                        {pass.price}
                      </span>
                      {pass.priceSuffix && (
                        <span className="text-xs text-gray-400 font-medium group-hover:text-white/60 transition-colors duration-500">
                          {pass.priceSuffix}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2 flex-1">
                    {pass.features.map((f, j) => (
                      <li
                        key={j}
                        className="text-xs text-gray-500 group-hover:text-white/70 transition-colors duration-500 flex items-start gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-brand group-hover:bg-white shrink-0 mt-1.5 transition-colors duration-500" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {pass.note && (
                    <p className="text-[0.65rem] font-medium text-gray-400 group-hover:text-white/50 transition-colors duration-500 border-t border-gray-100 group-hover:border-white/10 pt-3">
                      {pass.note}
                    </p>
                  )}

                  <Link
                    href={`/register/${pass.slug}`}
                    className="inline-flex items-center justify-center gap-2 bg-black text-white text-xs font-black tracking-widest uppercase px-6 py-3.5 group-hover:bg-white group-hover:text-brand transition-all duration-500 mt-auto"
                  >
                    {pass.price === 'Free' ? 'Apply Now' : 'Register'}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Exhibition Stalls */}
      <section className="bg-white py-20 md:py-24 px-6 md:px-12 border-b border-gray-200">
        <div ref={stallRef} className="max-w-360 mx-auto">
          <motion.div
            className="flex flex-col gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={stallInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand text-xs font-black tracking-[0.2em] uppercase">
              Exhibition Space
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-black tracking-tight">
              Exhibition Stall Bookings
            </h2>
            <p className="text-gray-500 text-base max-w-xl mt-1">
              Showcase your products and innovations. Limited stalls on first-come, first-served basis.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {STALL_TYPES.map((stall, i) => {
              const Icon = stall.icon
              return (
                <motion.div
                  key={stall.slug}
                  className={`bg-white border border-gray-200 p-8 flex flex-col gap-5 group hover:bg-brand transition-colors duration-500 ${
                    stall.featured ? 'border-brand/30' : ''
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={stallInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="text-brand group-hover:text-white transition-colors duration-500"
                    />
                    {stall.featured && (
                      <span className="text-[0.6rem] font-black tracking-widest uppercase bg-brand/10 text-brand px-2 py-0.5 group-hover:bg-white/20 group-hover:text-white transition-colors duration-500">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-black text-black group-hover:text-white transition-colors duration-500">
                      {stall.label}
                    </h3>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-black text-brand group-hover:text-white transition-colors duration-500">
                        {stall.price}
                      </span>
                      <span className="text-xs text-gray-400 font-medium group-hover:text-white/60 transition-colors duration-500">
                        {stall.priceSuffix}
                      </span>
                    </div>
                    <span className="text-[0.65rem] text-gray-400 group-hover:text-white/40 transition-colors duration-500">
                      {stall.basePrice}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2 flex-1">
                    {stall.features.map((f, j) => (
                      <li
                        key={j}
                        className="text-xs text-gray-500 group-hover:text-white/70 transition-colors duration-500 flex items-start gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-brand group-hover:bg-white shrink-0 mt-1.5 transition-colors duration-500" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/register/stall/${stall.slug}`}
                    className="inline-flex items-center justify-center gap-2 bg-black text-white text-xs font-black tracking-widest uppercase px-6 py-3.5 group-hover:bg-white group-hover:text-brand transition-all duration-500 mt-auto"
                  >
                    Book Stall
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </motion.div>
              )
            })}
          </div>

          <motion.p
            className="text-xs text-gray-400 mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={stallInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Stall allocation is limited and will be confirmed on a first-come, first-served basis.
          </motion.p>
        </div>
      </section>
    </>
  )
}
