'use client'

import { motion } from "motion/react"
import Image from "next/image"
import { speakersList } from "@/data/speakers"

export function SpeakersGrid() {
  // Isolate strictly the non-featured general roster
  const gridSpeakers = speakersList.filter(s => !s.featured)

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 40 
    },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]
      }
    }
  }

  return (
    <section className="bg-surface relative w-full py-24 md:py-32 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
            Global <span className="text-brand">Roster</span>
          </h2>
          <div className="w-16 h-1 bg-brand mt-6" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {gridSpeakers.map((speaker) => (
            <motion.article 
              key={speaker.id}
              variants={itemVariants}
              className="group relative overflow-hidden aspect-[3/4] bg-gray-100 border border-gray-200 cursor-pointer"
            >
              {speaker.image ? (
                <Image
                  src={speaker.image}
                  alt={speaker.name}
                  fill
                  className="object-cover object-center transition-transform duration-[800ms] group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300 font-bold tracking-widest uppercase">
                  PHOTO
                </div>
              )}

              {/* Architectural Overlay Lines */}
              <div className="absolute inset-0 pointer-events-none border border-black/5" />
              
              {/* Dynamic Gradient Mask bounds text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Information Block - Slides up on Hover */}
              <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-6 h-1 bg-brand mb-4 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-100" />
                <h3 className="text-white text-xl font-bold uppercase tracking-tight leading-tight mb-2">
                  {speaker.name}
                </h3>
                <p className="text-gray-300 text-xs font-medium uppercase tracking-wider leading-relaxed line-clamp-2">
                  {speaker.role}
                </p>
              </div>

            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
