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
      className="relative h-screen flex flex-col justify-center overflow-hidden"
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

      {/* ── Content — centered ─────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-14 flex flex-col gap-5 justify-center items-center ">
        {/* Badge */}
        <div>
          <span className="inline-flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.18em] uppercase text-white/55 border border-white/15 px-3.5 py-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#5227FF] shrink-0"
              aria-hidden="true"
            />
            India&apos;s Premier Youth Innovation Summit
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-4xl md:text-7xl font-black text-white uppercase">
            Innovators Conclave
            <span className="text-[#5227FF] ml-5">2026</span>
          </h1>

          <p className="text-lg md:text-4xl tracking-normal text-white/60 mt-1">
            Where Innovation Meets Impact
          </p>
        </div>

        {/* Description */}
        <p className="text-[0.9375rem] md:text-xl max-w-3xl text-center leading-relaxed text-white/50">
          Join the most influential innovators and entrepreneurs at India&apos;s
          premier platform for youth-led innovation.
        </p>

        {/* Powered by */}
        <div className="flex flex-col gap-2.5">
          <p className="text-[0.65rem] font-bold tracking-[0.22em] uppercase text-white/35">
            Powered by
          </p>
          <div className="flex items-center gap-12 flex-wrap">
            {POWERED_BY.map((logo, i) => (
              <div
                key={i}
                className="relative h-16 w-42 opacity-60 hover:opacity-90 transition-opacity duration-200"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-10 h-px bg-white/45" aria-hidden="true" />

        {/* Date / Venue + CTA */}
        {/* <div className="flex flex-col items-center gap-5"> */}
        <div className="flex items-center gap-2.5 text-sm text-white/75 font-medium tracking-wide">
          <MapPinIcon className="shrink-0 opacity-60" aria-hidden="true" />
          25th – 26th October 2026
          <span className="text-white/75 mx-1">·</span>
          BITS Pilani, Hyderabad Campus
        </div>

        <Link
          href="/register"
          className="w-fit inline-flex items-center gap-3 bg-[#5227FF] text-white text-[0.75rem] font-black tracking-[0.14em] uppercase px-8 py-4 hover:bg-[#5227FF]/80 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 group"
        >
          Book your Pass
          <ArrowRight
            size={18}
            className="group-hover:translate-x-1 transition-transform duration-200"
          />
        </Link>
        {/* </div> */}
      </div>
    </section>
  );
}

export default Hero;
