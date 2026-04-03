'use client'

import { ArrowRight, MapPinIcon, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const BG_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1170&auto=format&fit=crop";

const POWERED_BY = [
  { src: "/powered-by/1.png", alt: "Powered-by partner 1" },
  { src: "/powered-by/2.png", alt: "Powered-by partner 2" },
  { src: "/powered-by/3h.png", alt: "Powered-by partner 3" },
];

const QUICK_LINKS = [
  { label: 'Hackathon',            href: '/events/hackathon' },
  { label: 'The Pitch Floor',      href: '/events/pitch-floor' },
  { label: 'Startup Expo',         href: '/events/startup-expo' },
  { label: 'School Innovation',    href: '/events/school-innovation' },
  { label: 'Strategic Dialogues',  href: '/events/strategic-dialogues' },
];

// Shared entrance variants
const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const fadeIn = {
  hidden: { opacity: 0, filter: "blur(4px)" },
  visible: { opacity: 1, filter: "blur(0px)" },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.7, filter: "blur(8px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
};

export function Hero({ introDone = true }: { introDone?: boolean }) {
  const animateState = introDone ? "visible" : "hidden";

  return (
    <section
      className="relative min-h-screen flex flex-col pt-24 pb-8.25 overflow-hidden bg-black"
      aria-label="Hero"
    >
      {/* ── Background image + Overlay ── */}
      <motion.div
        className="absolute inset-0 z-0 bg-black"
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={introDone ? { scale: 1 } : { scale: 1.08 }}
          transition={{ duration: 3.5, ease: "easeOut" }}
        >
          <Image
            src={BG_IMAGE}
            alt="Innovators Conclave 2026 — conference audience"
            fill
            priority
            quality={90}
            className="object-cover object-top"
            sizes="100vw"
          />
        </motion.div>

        {/* ── Overlay ── */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.75) 35%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.15) 100%)",
          }}
          aria-hidden="true"
        />
      </motion.div>

      {/* ── Quick Links Sidebar (desktop only) ── */}
      <motion.nav
        className="absolute right-0 top-24 z-20 hidden lg:flex flex-col items-stretch"
        aria-label="Quick event links"
        initial={{ opacity: 0, x: 30 }}
        animate={introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
        transition={{ duration: 0.8, delay: 2.0, ease: "easeOut" }}
      >
        {QUICK_LINKS.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center gap-2 px-5 py-3 text-[0.65rem] font-bold tracking-[0.15em] uppercase text-white/70 border-b border-white/5 hover:text-white hover:bg-brand/90 transition-transform duration-300 relative"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand/50 group-hover:bg-white group-hover:scale-125 transition-all duration-300 shrink-0" />
            {link.label}
            <Plus
              size={10}
              className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0"
            />
          </Link>
        ))}
      </motion.nav>

      {/* ── Content ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-5 md:gap-7 w-full max-w-7xl mx-auto px-8 md:px-14 py-10">
        {/* Badge */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <span className="inline-flex text-center items-center gap-2 text-[0.6rem] sm:text-[0.7rem] font-bold tracking-[0.4em] uppercase text-white/55 px-3.5 py-1.5">
            India&apos;s Premier Youth Innovation Summit
          </span>
        </motion.div>

        {/* Heading */}
        <div className="flex flex-col gap-2 text-center">
          <motion.h1
            className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black leading-[0.92] tracking-[-1px] md:tracking-[2px] text-white uppercase"
            variants={fadeUp}
            initial="hidden"
            animate={animateState}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
          >
            Innovators Conclave
            <motion.span
              className="text-brand ml-3 md:ml-5 inline-block"
              variants={scaleIn}
              initial="hidden"
              animate={animateState}
              transition={{
                duration: 0.6,
                delay: 0.7,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
            >
              2026
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-2xl md:text-3xl lg:text-4xl tracking-normal text-white/60 mt-1"
            variants={fadeUp}
            initial="hidden"
            animate={animateState}
            transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
          >
            Where Innovation Meets Impact
          </motion.p>
        </div>

        {/* Description */}
        <motion.p
          className="text-md sm:text-lg md:text-xl max-w-2xl text-center leading-relaxed text-white/50"
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
        >
          Join the most influential innovators and entrepreneurs at India&apos;s
          premier platform for youth-led innovation.
        </motion.p>

        {/* Powered by */}
        <motion.div
          className="flex flex-col items-center gap-2.5"
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.5, delay: 1.3, ease: "easeOut" }}
        >
          <p className="text-[0.8rem] sm:text-[0.65rem] font-bold tracking-[0.22em] uppercase text-white/35">
            Powered by
          </p>
          <div className="flex items-center sm:gap-10 flex-wrap justify-center">
            {POWERED_BY.map((logo, i) => (
              <motion.div
                key={i}
                className={`relative h-7 md:h-16 sm:h-9 opacity-65 hover:opacity-100 transition-opacity duration-200 ${i === 2 ? "w-12 sm:w-24 md:w-32" : "w-24 sm:w-32 md:w-42"}`}
                initial={{ opacity: 0, y: 10 }}
                animate={introDone ? { opacity: 0.65, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.4, delay: 1.4 + i * 0.1, ease: "easeOut" }}
                whileHover={{ opacity: 1 }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className={`object-contain object-left ${i === 2 ? "pl-6 sm:pl-4" : ""}`}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-10 h-px bg-white/45"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={introDone ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.5, delay: 1.6, ease: "easeOut" }}
        />

        {/* Date / Venue + CTA */}
        <motion.div
          className="flex justify-center items-center gap-2 text-xs sm:text-sm text-white/75 font-medium tracking-wide"
          variants={fadeUp}
          initial="hidden"
          animate={animateState}
          transition={{ duration: 0.5, delay: 1.7, ease: "easeOut" }}
        >
          <MapPinIcon size={13} className="shrink-0 opacity-75" aria-hidden="true" />
          24th & 25th October 2026
          <span className="text-white/75 mx-0.5">·</span>
          JNTU Anantapuram, Andhra Pradesh
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.5, delay: 1.9, type: "spring", stiffness: 200, damping: 20 }}
        >
          <Link
            href="/register"
            className="inline-flex items-center gap-3 bg-brand text-white text-[0.75rem] font-black tracking-[0.14em] uppercase px-8 py-4 hover:bg-brand/80 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 group"
          >
            Book your Pass
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
