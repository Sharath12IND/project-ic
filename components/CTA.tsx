import Link from 'next/link'
import { ArrowRight, Ticket } from 'lucide-react'

export function CTA() {
  return (
    <section className="bg-[#f8f8f8] py-24 px-6 md:px-12 w-full text-black overflow-hidden relative border-t border-gray-200">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at center, #5227ff 0%, transparent 60%)", backgroundSize: "100% 100%" }} />
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
        <div className="inline-flex items-center gap-3">
          <span className="h-px w-8 bg-[#5227FF]" />
          <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
            Don&apos;t Miss Out
          </span>
          <span className="h-px w-8 bg-[#5227FF]" />
        </div>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-black leading-tight tracking-tight">
          Ready to Shape the <br className="hidden md:block" />
          <span className="text-[#5227FF] tracking-normal uppercase">Future?</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl font-light">
          Join thousands of innovators, creators, and industry leaders at India&apos;s premier tech summit.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mt-6 w-full justify-center">
          <Link
            href="/register"
            className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-base font-black tracking-widest uppercase px-10 py-5 transition-colors duration-300 group"
          >
            <Ticket size={20} />
            Get Your Pass
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        <p className="text-sm text-gray-500 mt-4 tracking-wide">
          Limited early-bird tickets available.
        </p>
      </div>
    </section>
  )
}
