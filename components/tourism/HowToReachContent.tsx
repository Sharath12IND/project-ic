'use client'

import { motion } from 'motion/react'

export function HowToReachContent() {
  return (
    <div className="min-h-screen w-full relative pt-32 pb-24 text-black">
      {/* Radial Gradient Background */}
      <div
        className="absolute top-0 left-0 right-0 h-112.5 md:h-150 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(125% 125% at 50% 90%, #fff 40%, #0005ff 100%)",
        }}
      />
      
      <div className="container mx-auto max-w-3xl px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Travel Info</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-black leading-[1.1] tracking-tight mb-8">
            How to Reach Anantapuramu
          </h1>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Anantapuramu is well connected to nearby major cities with National Highway 44 and National Highway 205. The NH–44 connects it to Bangalore and NH–205 connects it to Chennai via Renigunta. The Andhra Pradesh State Road Transport Corporation operates bus services from Anantapur bus station. The city has a total road length of 298.12 km.
            </p>
            <p>
              Anantapuramu provides rail connectivity for the city and is classified as an A–category station in Guntakal railway division of South Central Railway zone. The nearest International airport is Kempegowda International Airport, Bengaluru which is 190 kilometers away.
            </p>
          </div>
        </motion.div>

        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-black">By Air</h3>
            <ul className="space-y-2 text-lg text-gray-700 list-disc list-inside ml-4 marker:text-brand">
              <li>184 km away from <strong>Kempegowda International Airport (BLR)</strong>, Bangalore</li>
              <li>235 km away from <strong>Tirupati Airport (TIR)</strong>, Tirupati</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-black">By Road</h3>
            <ul className="space-y-2 text-lg text-gray-700 list-disc list-inside ml-4 marker:text-brand">
              <li>218 km away from <strong>Bangalore Bus Station</strong></li>
              <li>350 km away from <strong>Hyderabad Bus Station</strong></li>
              <li>485 km away from <strong>Vijayawada Bus Station</strong></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-black">By Train</h3>
            <ul className="space-y-2 text-lg text-gray-700 list-disc list-inside ml-4 marker:text-brand">
              <li>214 km away from <strong>Bangalore Majestic Railway Station</strong></li>
              <li>402 km away from <strong>Hyderabad Kacheguda Railway Station</strong></li>
              <li>477 km away from <strong>Vijayawada Railway Station</strong></li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
