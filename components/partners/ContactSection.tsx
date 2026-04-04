'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'

const REGIONAL_CONTACTS = [
  {
    region: 'Tamil Nadu',
    name: 'Mr Sujith Kumar',
    phones: ['+91 93446 22001'],
  },
  {
    region: 'Andhra Pradesh',
    name: 'Mr Manegar Hasheer',
    phones: ['+91 80196 61641'],
  },
  {
    region: 'Karnataka',
    name: 'Mr Kabeer',
    phones: ['+91 8884756333'],
  },
  {
    region: 'Telangana',
    name: 'Mr Hemanth Sunkara',
    phones: ['+91 94915 20469'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' as const }
  },
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="bg-white py-24 px-6 md:px-12 w-full border-t border-gray-200">
      <div className="max-w-[93%] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Get In Touch</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Let&apos;s Build Together
          </motion.h2>
        </div>

        {/* Main Contact + Regional Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Contact Card */}
          <motion.div 
            className="lg:col-span-1 bg-brand text-white p-8 md:p-12 flex flex-col gap-8"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-black mb-2">Partnership Enquiries</h3>
              <p className="text-white/70">Reach out to discuss sponsorship and partnership opportunities</p>
            </div>

            <div className="flex flex-col gap-4">
              <a href="tel:+919994223602" className="flex items-center gap-3 text-white/90 hover:text-white transition-colors">
                <div className="w-10 h-10 bg-white/20 flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <span>+91 8008270087 / 8884756333</span>
              </a>
              
              <a href="mailto:secretariat@innovatorsconclave.org.in" className="flex items-center gap-3 text-white/90 hover:text-white transition-colors">
                <div className="w-10 h-10 bg-white/20 flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <span className="break-all">secretariat@innovatorsconclave.org.in</span>
              </a>
              
              <div className="flex items-start gap-3 text-white/90">
                <div className="w-10 h-10 bg-white/20 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <span>JNTU Anantapuram, Andhra Pradesh, India</span>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-white/20">
              <p className="text-white/60 text-sm">Event Dates</p>
              <p className="text-xl font-bold">24th & 25th October 2026</p>
            </div>
          </motion.div>

          {/* Regional Contacts Grid */}
          <motion.div 
            className="lg:col-span-2"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <p className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">Regional Representatives</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-l border-gray-200">
              {REGIONAL_CONTACTS.map((contact, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  className="border-b border-r border-gray-200 p-6 md:p-8 group hover:bg-surface transition-colors duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-black">{contact.region}</h4>
                      <p className="text-gray-500 text-sm">{contact.name}</p>
                    </div>
                    <span className="text-3xl font-black text-gray-100 group-hover:text-brand/20 transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    {contact.phones.map((phone, j) => (
                      <a 
                        key={j}
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="text-gray-600 hover:text-brand transition-colors text-sm"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
