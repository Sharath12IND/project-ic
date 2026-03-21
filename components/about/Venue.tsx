'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { MapPin, Calendar, Map } from 'lucide-react'
import Image from 'next/image'

export function Venue() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="bg-black py-24 px-6 md:px-12 w-full text-white border-y border-white/10">
      <div className="max-w-[93%] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Content */}
        <motion.div 
          className="flex-1 flex flex-col gap-8"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex flex-col gap-3">
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Location & Dates</span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              Where It All Happens
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                <MapPin className="text-brand" size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">BITS Pilani, Hyderabad Campus</h3>
                <p className="text-white/60 leading-relaxed max-w-md">
                  Jawahar Nagar, Kapra Mandal, Medchal District, Hyderabad, Telangana 500078
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                <Calendar className="text-brand" size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">25th – 26th October 2026</h3>
                <p className="text-white/60">3 Days of Innovation & Impact</p>
              </div>
            </div>
          </div>

          <motion.a 
            href="#"
            target="_blank"
            className="inline-flex flex-row items-center justify-center gap-3 bg-white hover:bg-gray-100 text-black text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 w-fit mt-4"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Map size={18} />
            Get Directions
          </motion.a>
        </motion.div>

        {/* Image/Map placeholder */}
        <motion.div 
          className="flex-1 w-full relative aspect-square md:aspect-video lg:aspect-square overflow-hidden bg-zinc-900 border border-white/10"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <Image 
            src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
            alt="Hyderabad Campus"
            fill
            className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
          />
        </motion.div>
      </div>
    </section>
  )
}
