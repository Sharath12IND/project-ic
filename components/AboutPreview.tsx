import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function AboutPreview() {
  return (
    <section className="py-24 px-6 md:px-12 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col gap-6 lg:pr-10">
        <div className="inline-flex items-center gap-3">
          <span className="h-px w-8 bg-[#5227FF]" />
          <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
            About The Conclave
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tight">
          India&apos;s Premier Youth <br className="hidden md:block" />
          <span className="bg-linear-to-r from-white/90 to-white/40 bg-clip-text text-transparent">
            Innovation Platform
          </span>
        </h2>

        <div className="flex flex-col gap-6 mt-4 text-white/50 text-lg leading-relaxed font-light">
          <p>
            Innovators Conclave 2026 is a premier platform bringing together student
            innovators, entrepreneurs, and change-makers from across the country. 
            This immersive event in Hyderabad features keynote presentations, multi-track 
            hackathons, panel discussions, and expansive exhibition opportunities.
          </p>
          <p>
            IC2026 focuses on <strong className="text-white font-medium">&quot;Where Innovation Meets Impact&quot;</strong> — 
            exploring emerging trends, deep-tech solutions, and strategies that will shape the future. 
            Join us to connect with industry pioneers, secure seed capital, and accelerate your vision.
          </p>
        </div>

        <div className="mt-8 flex items-center gap-6">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-white font-bold tracking-widest uppercase text-sm group hover:translate-x-1 transition-transform duration-200"
          >
            Discover More
            <ArrowRight size={16} className="text-[#5227FF] group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>

      {/* ── Visual/Grid ─────────────────────────────────────────────────── */}
      <div className="flex-1 w-full grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4 pt-12">
          {/* Card 1 */}
          <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=800&auto=format&fit=crop"
              alt="Mentorship"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10" />
            <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/20 transition-colors duration-500 z-20 pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-20">
              <p className="text-white font-bold text-lg">Mentorship</p>
              <p className="text-white/60 text-sm">40+ Industry Experts</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Card 2 */}
          <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop"
              alt="Networking"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10" />
            <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/20 transition-colors duration-500 z-20 pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-20">
              <p className="text-white font-bold text-lg">Connections</p>
              <p className="text-white/60 text-sm">1000+ Participants</p>
            </div>
          </div>
          
          {/* Highlight Box */}
          <div className="bg-linear-to-br from-[#5227FF] to-[#3615b5] rounded-2xl p-8 flex flex-col justify-center gap-2 shadow-2xl border border-[#5227FF]/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-size-[250%_250%] opacity-0 group-hover:opacity-100 group-hover:bg-position-[100%_100%] transition-all duration-1000 ease-out" />
            <h4 className="text-4xl lg:text-5xl font-black text-white relative z-10">₹10L+</h4>
            <p className="text-white/90 font-bold text-sm tracking-widest uppercase relative z-10 mt-1">Seed Capital Grants</p>
          </div>
        </div>
      </div>
    </section>
  )
}
