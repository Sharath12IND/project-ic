'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { ArrowRight, MapPin, Mail, Phone } from 'lucide-react'
import Image from 'next/image'

export function ExhibitionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="bg-black py-24 px-6 md:px-12 w-full text-white">
      <div className="max-w-[93%] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Content */}
        <div className="flex-1 flex flex-col gap-8">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
              Exhibition Space
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Book Your <br />
            <span className="text-brand">Exhibition Stall</span>
          </motion.h2>

          <motion.p
            className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl"
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          >
            Showcase your products or services with a premium exhibition booth at IC2026. 
            Connect with potential clients and partners in our vibrant exhibition area featuring 50+ booths.
          </motion.p>

          {/* Exhibition Features */}
          <motion.div
            className="grid grid-cols-2 gap-6 py-8 border-t border-b border-white/10"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          >
            <div className="flex flex-col gap-2">
              <span className="text-4xl lg:text-5xl font-black text-white">50+</span>
              <span className="text-sm font-bold tracking-widest text-white/40 uppercase">Booths Available</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl lg:text-5xl font-black text-white">1000+</span>
              <span className="text-sm font-bold tracking-widest text-white/40 uppercase">Expected Footfall</span>
            </div>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          >
            <p className="text-white/40 text-sm font-bold tracking-widest uppercase">Contact for Stall Booking</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="mailto:secretariat@innovatorsconclave.org.in" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                <Mail size={16} />
                <span className="text-sm">secretariat@innovatorsconclave.org.in</span>
              </a>
              <a href="tel:+919344622001" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                <Phone size={16} />
                <span className="text-sm">+91 93446 22001</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.55, ease: 'easeOut' }}
          >
            <a
              href="mailto:secretariat@innovatorsconclave.org.in?subject=Exhibition Stall Inquiry - IC2026"
              className="inline-flex flex-row items-center justify-center gap-3 bg-brand hover:bg-brand-hover text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 group w-fit"
            >
              Secure Your Stall
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          className="flex-1 w-full"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={isInView ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}}
          transition={{ duration: 1.3, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="relative aspect-4/3 lg:aspect-square w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
              alt="BITS Pilani Hyderabad Campus"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Overlay with location badge */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 text-white">
              <div className="w-10 h-10 bg-brand flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-bold">BITS, Hyderabad</p>
                <p className="text-white/60 text-sm">25th – 26th October 2026</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
