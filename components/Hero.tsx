import { ArrowRight, MapPinIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BG_IMAGE =
  // 'https://images.unsplash.com/photo-1592758080692-b6a5dbe9c725?q=80&w=1170&auto=format&fit=crop'
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1170&auto=format&fit=crop";

const POWERED_BY = [
  { src: "/powered-by/1.png", alt: "Powered-by partner 1" },
  { src: "/powered-by/2.png", alt: "Powered-by partner 2" },
  { src: "/powered-by/3.png", alt: "Powered-by partner 3" },
];

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col pt-24 pb-8.25 overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Background image ─────────────────────────────────────────────── */}
      <Image
        src={BG_IMAGE}
        alt="Innovators Conclave 2026 — conference audience"
        fill
        priority
        quality={90}
        className="object-cover object-top scale-[1.02]"
        sizes="100vw"
      />

      {/* ── Overlay: bottom-to-top — lifts content out of the audience area ───── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.75) 35%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.15) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Content — centered within remaining viewport ─────────────────── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-5 md:gap-7 w-full max-w-7xl mx-auto px-8 md:px-14 py-10">
        {/* Badge */}
        <div>
          <span className="inline-flex text-center items-center gap-2 text-[0.6rem] sm:text-[0.7rem] font-bold tracking-[0.18em] uppercase text-white/55 border border-white/15 px-3.5 py-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#5227FF] shrink-0"
              aria-hidden="true"
            />
            India&apos;s Premier Youth Innovation Summit
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black leading-[0.92] tracking-[-1px] md:tracking-[2px] text-white uppercase">
            Innovators Conclave
            <span className="text-[#5227FF] ml-3 md:ml-5">2026</span>
          </h1>

          <p className="text-base sm:text-2xl md:text-3xl lg:text-4xl tracking-normal text-white/60 mt-1">
            Where Innovation Meets Impact
          </p>
        </div>

        {/* Description */}
        <p className="text-md sm:text-lg md:text-xl max-w-2xl text-center leading-relaxed text-white/50">
          Join the most influential innovators and entrepreneurs at India&apos;s
          premier platform for youth-led innovation.
        </p>

        {/* Powered by */}
        <div className="flex flex-col items-center gap-2.5">
          <p className="text-[0.8rem] sm:text-[0.65rem] font-bold tracking-[0.22em] uppercase text-white/35">
            Powered by
          </p>
          <div className="flex items-center gap-6 sm:gap-10 flex-wrap justify-center">
            {POWERED_BY.map((logo, i) => (
              <div
                key={i}
                className="relative h-7 w-24 sm:h-9 sm:w-32 md:h-16 md:w-42 opacity-65 hover:opacity-100 transition-opacity duration-200"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain object-left"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-10 h-px bg-white/45" aria-hidden="true" />

        {/* Date / Venue + CTA */}
        {/* <div className="flex flex-col items-center gap-5"> */}
        <div className="flex justify-center items-center gap-2 text-xs sm:text-sm text-white/75 font-medium tracking-wide">
          <MapPinIcon size={13} className="shrink-0 opacity-75" aria-hidden="true" />
          25th – 26th October 2026
          <span className="text-white/75 mx-0.5">·</span>
          BITS Pilani, Hyderabad Campus
        </div>

        <div className="flex justify-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-3 bg-[#5227FF] text-white text-[0.75rem] font-black tracking-[0.14em] uppercase px-8 py-4 hover:bg-[#5227FF]/80 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 group"
          >
            Book your Pass
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
