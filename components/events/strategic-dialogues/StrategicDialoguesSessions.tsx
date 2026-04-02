'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'motion/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const DIALOGUES = [
  {
    tag: 'Dialogue 1',
    title: 'Innovation as a Tool of Nation-Building',
    subtitle: 'From Policy Vision to Ground Execution',
    desc: 'Examining how innovation policies are conceived, implemented, and scaled at the grassroots level — and how young innovators can actively contribute to national development.',
    dimensions: [
      'How national and state innovation policies translate into real-world impact',
      'Why many well-designed initiatives fail during execution',
      'Role of administration, leadership, and accountability',
      'Case studies of successful policy-driven innovation',
    ],
    panel: ['Senior IAS Officers', 'Policymakers', 'Public Sector Innovation Leaders', 'Social Impact Innovators'],
  },
  {
    tag: 'Dialogue 2',
    title: 'Strategic Technologies & National Security',
    subtitle: "India's Future Beyond Borders",
    desc: 'How strategic technologies shape national security and how students and startups can responsibly contribute to defence, aerospace, and cyber security domains.',
    dimensions: [
      'Indigenous innovation in defence and aerospace',
      'Opportunities for students in strategic sectors',
      'Challenges in defence R&D, testing, and procurement',
      'Ethical responsibility in strategic technology',
    ],
    panel: ['DRDO / ISRO Scientists', 'Defence Tech Entrepreneurs', 'Strategic Policy Experts', 'Senior Technologists'],
  },
  {
    tag: 'Dialogue 3',
    title: 'From Student to System-Builder',
    subtitle: 'Creating Companies That Outlive the Founder',
    desc: 'Moving beyond startup motivation to focus on long-term thinking, leadership, ethics, and building scalable, resilient organizations that create sustained value.',
    dimensions: [
      'Difference between a startup and an institution',
      'Leadership maturity and organizational culture',
      'Scaling responsibly without losing purpose',
      'Ethics, governance, and accountability in entrepreneurship',
    ],
    panel: ['Founders Who Have Scaled', 'Industry Leaders', 'Senior Entrepreneurs', 'Business Ecosystem Leaders'],
  },
  {
    tag: 'Dialogue 4',
    title: 'Inside the Startup Ecosystem',
    subtitle: 'The Truth About Incubation, Funding & Selection',
    desc: 'A transparent and honest view of how incubators, accelerators, and investors evaluate startups — offering clarity over hype and realistic preparation for founders.',
    dimensions: [
      'How incubators and accelerators select startups',
      'What investors actually look for beyond pitch decks',
      'Common reasons startups fail even after funding',
      'Role of mentorship versus money',
    ],
    panel: ['Heads of Incubators', 'Angel Investors', 'Startup Evaluators', 'Program Directors'],
  },
  {
    tag: 'Dialogue 5',
    title: 'Technology, Law & Governance',
    subtitle: 'Power, Responsibility and Control',
    desc: 'Examining the intersection of technology, law, and governance — particularly in AI, data privacy, cybercrime, surveillance, and digital governance.',
    dimensions: [
      'Technology in policing and administration',
      'Cybersecurity threats and law enforcement',
      'Balancing innovation with civil liberties',
      'Legal frameworks for emerging technologies',
    ],
    panel: ['Senior IPS Officers', 'Digital Governance Experts', 'Technology Law Professionals', 'Policy Specialists'],
  },
  {
    tag: 'Dialogue 6',
    title: 'Industry at Scale',
    subtitle: 'How Global Enterprises Build, Govern, and Sustain Innovation',
    desc: 'How large enterprises innovate at scale, adopt emerging technologies responsibly, and how students can prepare for roles in complex organizational systems.',
    dimensions: [
      'How enterprises evaluate and adopt new technologies',
      'Enterprise vs startup innovation models',
      'Role of R&D, innovation labs, and internal incubation',
      'Skills and expectations from industry-ready graduates',
    ],
    panel: ['VP / Head of Engineering (IBM, Accenture, Infosys)', 'Corporate Innovation Leaders', 'Digital Transformation Heads', 'Industry-Academia Engagement Heads'],
  },
]

export function StrategicDialoguesSessions() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const timelineRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!timelineRef.current) return

    gsap.set('.sd-progress-line', { height: 0 })

    gsap.to('.sd-progress-line', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      }
    })

    const nodes = gsap.utils.toArray('.sd-node') as HTMLElement[]
    nodes.forEach((node) => {
      gsap.from(node, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 88%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  }, { scope: timelineRef })

  return (
    <section className="bg-white text-black py-24 px-6 md:px-12 w-full border-b border-gray-200 relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-16">

        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center gap-4">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headerInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">6 Sessions</span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            The Dialogues
          </motion.h2>
          <motion.p
            className="text-gray-500 text-lg md:text-xl max-w-2xl leading-relaxed mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Each session is designed around critical themes with carefully composed panels of practitioners, not just commentators.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative w-full py-6">
          {/* Background Line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gray-200 rounded-full" />
          {/* Glowing Progress Line */}
          <div className="sd-progress-line absolute left-[22px] top-0 w-[4px] bg-brand shadow-[0_0_15px_rgba(82,39,255,0.4)] rounded-full h-0 z-10 origin-top" />

          <div className="flex flex-col gap-0 relative z-20">
            {DIALOGUES.map((item, i) => (
              <div
                key={i}
                className="sd-node flex items-start gap-6 group"
              >
                {/* Node Dot */}
                <div className="flex flex-col items-center shrink-0 pt-8">
                  <div className="w-[12px] h-[12px] rounded-full border-2 relative z-20 transition-all duration-300 bg-brand border-brand shadow-[0_0_10px_rgba(82,39,255,0.4)]" />
                </div>

                {/* Content */}
                <div className="flex-1 border-b border-gray-200 py-8 group-hover:border-brand/30 transition-colors duration-300">
                  <span className="text-brand font-black tracking-wider text-xs uppercase">
                    {item.tag}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-black group-hover:text-brand transition-colors duration-300 leading-tight mt-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-medium italic mt-1">
                    {item.subtitle}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed mt-3 max-w-2xl">
                    {item.desc}
                  </p>

                  {/* Key Dimensions */}
                  <div className="mt-5 flex flex-col gap-2">
                    <span className="text-xs font-bold tracking-widest uppercase text-brand/70">Key Dimensions</span>
                    <ul className="flex flex-col gap-1.5">
                      {item.dimensions.map((dim, j) => (
                        <li key={j} className="flex items-start gap-2 text-gray-500 text-sm">
                          <span className="w-1 h-1 rounded-full bg-brand shrink-0 mt-2" />
                          {dim}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Panel */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.panel.map((member, j) => (
                      <span key={j} className="text-[11px] font-bold tracking-wider uppercase text-gray-400 bg-gray-100 px-3 py-1.5 group-hover:bg-brand/5 group-hover:text-brand/70 transition-colors duration-300">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
