import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function HackathonPreview() {
  return (
    <section className="bg-white py-24 px-6 md:px-12 w-full flex items-center min-h-[80vh]">
      <div className="max-w-[93%] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center w-full">
        {/* ── Content ── */}
        <div className="flex-1 flex flex-col gap-6 lg:pr-8">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#5227FF]" />
            <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
              36-Hour Hackathon
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-[1.1] tracking-tight">
            Code. Create. <br />
            <span>
              Dominate.
            </span>
          </h2>

          <p className="text-gray-800 text-lg md:text-xl leading-relaxed">
            Join 500+ top developers and designers in our flagship arena. 
            Tackle real-world problem statements from tech giants, push your limits, and compete for massive prize pools over 36 adrenaline-fueled hours.
          </p>

          <div className="grid grid-cols-2 gap-8 py-8 border-y border-gray-300">
            <div className="flex flex-col gap-2">
              <span className="text-4xl lg:text-6xl font-black text-black">₹5L+</span>
              <span className="text-sm font-bold tracking-widest text-gray-500 uppercase">Prize Pool</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl lg:text-6xl font-black text-black">10+</span>
              <span className="text-sm font-bold tracking-widest text-gray-500 uppercase">Tracks</span>
            </div>
          </div>

          <div className="">
            <Link
              href="/hackathon"
              className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 group w-fit"
            >
              Enter the Arena
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>

        {/* ── Visual ── */}
        <div className="flex-1 w-full">
          <div className="relative aspect-4/3 lg:aspect-square w-full overflow-hidden shadow-2xl shadow-gray-200/50">
            <Image 
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop" 
              alt="Hackathon coding arena" 
              fill 
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
