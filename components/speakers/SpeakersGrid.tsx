'use client'

import React, { useRef } from 'react'
import { speakersList } from '@/data/speakers'
import { motion, useInView } from 'motion/react'
import Image from 'next/image'

export function SpeakersGrid() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  // All non-featured speakers
  const gridSpeakers = speakersList.filter(s => !s.featured)

  return (
    <section className="py-24 px-6 md:px-12 bg-white text-black min-h-screen relative z-10">
      <div className="container mx-auto max-w-7xl" ref={containerRef}>
        
        <motion.div 
          className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6 justify-center w-full">
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Showcase</span>
            <span className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-black leading-[1.1] tracking-tight mb-6">
            Meet the Experts
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Discover the brilliant minds shaping the future across various domains. 
            Hover over their profiles to learn more about their journey and expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-12">
          {gridSpeakers.map((speaker, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
              className="group relative flex flex-col items-center cursor-pointer"
            >
              {/* Image Container with Hover Effects */}
              <div className="relative w-full aspect-4/5 rounded- overflow-hidden bg-gray-100 shadow-sm mb-6">
                <Image 
                  src={speaker.image || '/placeholder.png'} 
                  alt={speaker.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay for hover */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center p-6 text-center z-10 backdrop-blur-sm">
                  <p className="text-white text-sm font-medium leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    {speaker.bio ? speaker.bio : `${speaker.name} is a renowned expert in their field, bringing years of insights to the stage.`}
                  </p>
                  {speaker.linkedin && (
                    <div className="mt-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span className="text-white hover:text-brand transition-colors text-sm uppercase tracking-widest font-bold">
                        <a href={speaker.linkedin} target="_blank" rel="noopener noreferrer">View Profile</a>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Speaker Details */}
              <div className="text-center w-full px-2">
                <h3 className="text-xl font-bold text-black mb-1 group-hover:text-brand transition-colors duration-300">
                  {speaker.name}
                </h3>
                <p className="text-sm font-bold text-gray-600 mb-2">
                  {speaker.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
