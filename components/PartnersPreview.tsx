'use client'

import { partnersList } from "@/data/partners";
import { LogoLoop, LogoItem } from "./LogoLoop";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function PartnersPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const logos: LogoItem[] = partnersList.map((partner) => ({
    node: (
      <span className="text-xl md:text-3xl font-black text-gray-400 uppercase tracking-widest transition-colors duration-300 hover:text-[#5227FF]">
        {partner}
      </span>
    ),
  }));

  return (
    <section ref={sectionRef} className="bg-white py-24">
      <div className="w-full max-w-[93%] mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-8">
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-[#5227FF]" />
            <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
              Our Partners & Sponsors
            </span>
            <span className="h-px w-8 bg-[#5227FF]" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Supported by Giants
          </motion.h2>
          <motion.p
            className="text-gray-800 text-lg leading-relaxed mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          >
            Proudly supported by leading organizations committed to fostering innovation
          </motion.p>
        </div>

        <motion.div
          className="w-full flex items-center h-32 md:h-40"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <LogoLoop
            logos={logos}
            speed={60}
            direction="left"
            gap={100}
            logoHeight={40}
            pauseOnHover={true}
            fadeOut={true}
            fadeOutColor="#fff"
          />
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' }}
        >
          <Link
            href="/partners"
            className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 group w-fit"
          >
            Become A Partner
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
