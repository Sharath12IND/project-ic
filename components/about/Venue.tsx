'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { MapPin, Calendar, Map, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function Venue() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="bg-surface py-24 px-6 md:px-12 w-full text-black">
      <div className="max-w-[93%] mx-auto flex flex-col gap-16 lg:gap-24">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Content */}
        <motion.div 
          className="flex-1 flex flex-col gap-8"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Location & Dates</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              Where It All Happens
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                <MapPin className="text-brand" size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">JNTU Anantapuram</h3>
                <p className="text-gray-600 leading-relaxed max-w-md">
                  Sir Mokshagundam Visvesvaraya Road, Anantapuram, Andhra Pradesh 515002
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                <Calendar className="text-brand" size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">24th & 25th October 2026</h3>
                <p className="text-gray-600">Days of Innovation & Impact</p>
              </div>
            </div>
          </div>

          <motion.a 
            href="https://www.google.com/maps/place/JNTUA+COLLEGE+OF+ENGINEERING+ANANTAPURAM/@14.6769672,77.6023693,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb14a5558b7ff6d:0x25203867513f37ee!8m2!3d14.6769672!4d77.6023693!16s%2Fm%2F02vw4m2"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-row items-center justify-center gap-3 bg-brand hover:bg-brand-hover text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 w-fit mt-4"
            whileTap={{ scale: 0.98 }}
          >
            <Map size={18} />
            Get Directions
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Image/Map placeholder */}
        <motion.div 
          className="flex-1 w-full relative aspect-square md:aspect-video lg:aspect-square overflow-hidden bg-gray-100 border border-gray-200"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <Image 
            src="/jntu.webp"
            alt="JNTU Anantapuram Campus"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
      </div>
    </section>
  )
}
