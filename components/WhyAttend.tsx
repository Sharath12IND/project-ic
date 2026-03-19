import Image from 'next/image'

const REASONS = [
  {
    title: 'Market Trends',
    desc: 'Gain valuable insights into emerging trends and industry-specific forecasts.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Networking',
    desc: 'Connect with 1000+ innovators, leaders, and potential partners.',
    image: 'https://images.unsplash.com/photo-1528605105345-5344ea20e269?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Knowledge',
    desc: 'Learn from 45+ industry-leading speakers sharing their expertise.',
    image: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Innovation',
    desc: 'Discover cutting-edge technologies and disruptive strategies.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Opportunities',
    desc: 'Explore business development, investment, and partnership avenues.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Exhibition',
    desc: 'Visit 30+ exhibition booths showcasing innovative products and solutions.',
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=800&auto=format&fit=crop',
  },
]

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
  },
}

export function WhyAttend() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 })

  return (
    <section ref={sectionRef} className="bg-white py-24 px-6 md:px-12 w-full">
      <div className="max-w-[93%] mx-auto flex flex-col gap-12">
        <motion.div 
          className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight">
            Experience Innovation in Action
          </h2>
          <p className="text-gray-800 text-lg leading-relaxed mt-2">
            Innovators Conclave offers unprecedented access to the ideas, people, and technologies shaping the future.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {REASONS.map((reason, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="group relative aspect-square sm:aspect-4/3 lg:aspect-square bg-gray-100 overflow-hidden"
            >
              <Image 
                src={reason.image} 
                alt={reason.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              <div className="absolute inset-0 z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">{reason.title}</h3>
                <p className="text-white/90 font-medium text-sm leading-snug">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
