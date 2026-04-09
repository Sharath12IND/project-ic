'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

// Extended partners data with categories and logos
const PARTNERS_DATA = {
  title: [
    { name: "JNTU Anantapuram", logo: "/powered-by/3.png" },
  ],
  powered: [
    { name: "EtherWing", logo: "/powered-by/1.png" },
    { name: "Josalukas", logo: "/powered-by/2.png" },
    { name: "JNTU Anantapuram", logo: "/powered-by/3.png" },
  ],
  strategic: [
    { name: "AP Economic Development Board", logo: "/partners/edb.jpeg" },
    { name: "REVA University", logo: null },
    { name: "Mentisera", logo: null },
    { name: "ISRO", logo: null },
    { name: "DRDO", logo: null },
  ],
  industry: [
    { name: "Joy Alukkas Group", logo: null },
    { name: "Suchitra Group", logo: null },
    { name: "TCS", logo: null },
    { name: "Wadhwani Foundation", logo: null },
  ],
}

function PartnerCard({ partner, large = false }: { partner: { name: string; logo: string | null }; large?: boolean }) {
  return (
    <div 
      className={`bg-white border border-gray-200 flex items-center justify-center group hover:border-brand/50 hover:shadow-lg transition-all duration-300 ${large ? 'p-8 md:p-12' : 'p-6 md:p-8'}`}
    >
      {partner.logo ? (
        <div className={`relative ${large ? 'h-16 md:h-20 w-40 md:w-52' : 'h-10 md:h-14 w-28 md:w-36'} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}>
          <Image
            src={partner.logo}
            alt={partner.name}
            fill
            className={`object-contain ${partner.name === "JNTU Anantapuram" || partner.name === "AP Economic Development Board" ? "" : "invert"}`}
          />
        </div>
      ) : (
        <span className={`${large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'} font-black text-gray-300 uppercase tracking-wider group-hover:text-brand transition-colors duration-300 text-center`}>
          {partner.name}
        </span>
      )}
    </div>
  )
}

export function PartnersShowcase() {
  return (
    <section className="bg-surface py-24 px-6 md:px-12 w-full border-y border-gray-200 overflow-hidden">
      <div className="max-w-[93%] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto mb-20">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Our Partners</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] as const }}
          >
            Backed by Industry Leaders
          </motion.h2>
          
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Proudly supported by leading organizations committed to fostering innovation and empowering the next generation.
          </motion.p>
        </div>

        {/* Partners Grid - Independent fade-ins for smoother scrolling */}
        <div className="space-y-16">
          
          {/* Title Partner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Title Partner
            </p>
            <div className="flex justify-center">
              {PARTNERS_DATA.title.map((partner, i) => (
                <PartnerCard key={i} partner={partner} large />
              ))}
            </div>
          </motion.div>

          {/* Powered By */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Powered By
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {PARTNERS_DATA.powered.map((partner, i) => (
                <PartnerCard key={i} partner={partner} />
              ))}
            </div>
          </motion.div>

          {/* Strategic Partners */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Strategic Partners
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {PARTNERS_DATA.strategic.map((partner, i) => (
                <PartnerCard key={i} partner={partner} />
              ))}
            </div>
          </motion.div>

          {/* Industry Partners */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">
              Industry Partners
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {PARTNERS_DATA.industry.map((partner, i) => (
                <PartnerCard key={i} partner={partner} />
              ))}
            </div>
          </motion.div>

        </div>

        {/* Become a Partner CTA */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gray-500 mb-4">Want to join these industry leaders?</p>
          <a
            href="mailto:secretariat@innovatorsconclave.org.in?subject=Partnership Inquiry - IC2026"
            className="inline-flex items-center gap-2 text-brand font-bold hover:underline"
          >
            Get in touch with our partnership team
            <span className="text-lg">→</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
