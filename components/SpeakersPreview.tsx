'use client'

import { speakersList } from "@/data/speakers";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function SpeakersPreview() {
  const featuredSpeakers = speakersList.filter((s) => s.featured);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="bg-[#f8f8f8] py-24 px-6 md:px-12 w-full border-y border-gray-200">
      <div className="w-full max-w-[93%] mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-[#5227FF]" />
            <span className="text-[#5227FF] text-sm font-bold tracking-[0.2em] uppercase">
              Featured Speakers
            </span>
            <span className="h-px w-8 bg-[#5227FF]" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Hear From Leading Minds
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16 max-w-5xl mx-auto">
          {featuredSpeakers.map((speaker, index) => {
            const roleParts = speaker.role.split(/[,|]/);
            const title = roleParts[0];
            const company = roleParts.slice(1).join(", ").trim();

            return (
              <motion.div
                key={speaker.id}
                className="group flex flex-col items-center text-center cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 1.0,
                  delay: 0.15 * index + 0.2,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                <motion.div
                  className="aspect-square relative w-full overflow-hidden bg-[#e5e7eb] mb-6"
                  initial={{ clipPath: 'inset(0 0 100% 0)' }}
                  animate={isInView ? { clipPath: 'inset(0 0 0% 0)' } : {}}
                  transition={{
                    duration: 1.1,
                    delay: 0.15 * index + 0.3,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  <Image
                    src={speaker.image || "/speakers/featured/place_holder.webp"}
                    alt={speaker.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  {speaker.name}
                </h3>
                <p className="text-base text-gray-700 mb-1">
                  {title.trim()}
                </p>
                {company && (
                  <p className="text-sm font-bold text-[#5227FF]">
                    {company}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
        >
          <Link
            href="/speakers"
            className="inline-flex flex-row items-center justify-center gap-3 bg-[#5227FF] hover:bg-[#3615b5] text-white text-sm font-black tracking-widest uppercase px-8 py-4 transition-colors duration-300 group w-fit"
          >
            View All Speakers
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
