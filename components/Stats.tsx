import React from 'react'

const STATS = [
  { label: 'Innovators', value: '1000+' },
  { label: 'Speakers', value: '30+' },
  { label: 'Exhibition Booths', value: '50+' },
  { label: 'Hackathon Tracks', value: '10+' },
]

export function Stats() {
  return (
    <section className="relative z-20 w-full bg-[#f8f8f8] py-16 md:py-24 border-b border-gray-200">
      <div className="px-6 md:px-12 w-full max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row flex-wrap justify-between items-center gap-10 md:gap-4 relative group">
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center gap-2 relative z-10 w-full sm:w-auto flex-1 md:border-r last:border-0 border-gray-300">
              <h3 className="text-4xl md:text-5xl lg:text-7xl font-black text-[#111] tracking-tighter">
                {stat.value}
              </h3>
              <p className="text-sm md:text-base font-bold tracking-[0.15em] uppercase text-gray-500 text-center">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
