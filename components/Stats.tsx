'use client'

import React, { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'motion/react'

const STATS = [
  { label: 'Innovators', value: 1000, suffix: '+' },
  { label: 'Speakers', value: 30, suffix: '+' },
  { label: 'Exhibition Booths', value: 50, suffix: '+' },
  { label: 'Hackathon Tracks', value: 10, suffix: '+' },
]

const GRID_IMAGES = Array.from({ length: 12 }, (_, i) => `/stats-images/${i + 1}.jpg`)

// Animated counter hook
function useCounter(target: number, isActive: boolean, duration = 1.8) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return
    let start = 0
    const startTime = performance.now()
    const step = (now: number) => {
      const elapsed = (now - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target)
      if (current !== start) {
        start = current
        setCount(current)
      }
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isActive, target, duration])

  return count
}

function StatItem({ stat, index, isInView }: { stat: typeof STATS[0]; index: number; isInView: boolean }) {
  const count = useCounter(stat.value, isInView)

  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-2 relative z-10 w-full sm:w-auto flex-1 md:border-r last:border-0 border-gray-300"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.15 * index,
        ease: [0.19, 1, 0.22, 1],
      }}
    >
      <h3 className="text-4xl md:text-5xl lg:text-7xl font-black text-[#111] tracking-tighter tabular-nums">
        {count}{stat.suffix}
      </h3>
      <p className="text-sm md:text-base font-bold tracking-[0.15em] uppercase text-gray-500 text-center">
        {stat.label}
      </p>
    </motion.div>
  )
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full bg-[#f8f8f8] overflow-hidden"
    >
      {/* ── Image Grid Background ── */}
      <div className="relative w-full py-16 md:py-24">
        {/* Image mosaic grid behind stats */}
        <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 gap-1 opacity-[0.07]">
          {GRID_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              className="relative aspect-square overflow-hidden"
              initial={{ opacity: 0, scale: 0.6, rotateX: 25 }}
              animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.05 * i,
                ease: [0.19, 1, 0.22, 1],
              }}
              style={{ perspective: '800px' }}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 25vw, 16vw"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        {/* Stats content overlay */}
        <div className="relative z-10 px-6 md:px-12 w-full max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row flex-wrap justify-between items-center gap-10 md:gap-4">
            {STATS.map((stat, i) => (
              <StatItem key={i} stat={stat} index={i} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border */}
      <div className="border-b border-gray-200" />
    </section>
  )
}
