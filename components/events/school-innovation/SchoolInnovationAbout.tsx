'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const PARTICIPATION_DETAILS = [
  { title: 'Classes 6 to 10', desc: 'Students studying in Classes 6 to 10 from government, aided, and private schools are eligible to participate.' },
  { title: 'Individual or Team', desc: 'Participation is allowed as an individual student, or as a team of 2 to 3 students. Each can present one idea only.' },
  { title: 'Safe & Inclusive', desc: 'The program is conducted in a student-friendly and secure environment with dedicated volunteers for guidance.' },
]

const PRESENT_FORMS = [
  { title: 'Chart or Drawing', desc: 'Students may present ideas through charts, drawings, or visual explanations of their concept.' },
  { title: 'Simple Model', desc: 'A simple model — working or non-working. A working model is not compulsory.' },
  { title: 'Verbal Explanation', desc: 'Students may verbally explain their idea with notes. Language will not affect evaluation.' },
]

const FOCUS_POINTS = [
  'Understanding the problem',
  'Explaining their idea clearly',
  'Showing how the idea helps people',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5 }
  },
}

export function SchoolInnovationAbout() {
  const participateRef = useRef<HTMLDivElement>(null)
  const presentRef = useRef<HTMLDivElement>(null)
  const participateInView = useInView(participateRef, { once: true, amount: 0.1 })
  const presentInView = useInView(presentRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* Participation Section — Light */}
      <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
        <div ref={participateRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={participateInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
                Who Can Participate
              </span>
              <span className="h-px w-8 bg-brand" />
            </motion.div>
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={participateInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Young Innovators
            </motion.h2>
            <motion.p 
              className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={participateInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              A learning-focused student program designed to provide exposure to a national-level platform in a safe, inclusive, and encouraging environment.
            </motion.p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={participateInView ? "visible" : "hidden"}
          >
            {PARTICIPATION_DETAILS.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-white border-b border-r border-gray-200 p-8 flex flex-col gap-6 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-4xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-bold text-black group-hover:text-white transition-colors duration-500">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What to Present — Also Light (white bg for variety) */}
      <section className="relative z-10 bg-white py-24 px-6 md:px-12 w-full text-black border-b border-gray-200">
        <div ref={presentRef} className="max-w-[93%] mx-auto flex flex-col">
          <div className="flex flex-col items-start gap-4 max-w-3xl">
            <motion.div
              className="inline-flex items-center gap-3 origin-left"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={presentInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Presentation</span>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight tracking-tighter text-black"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              animate={presentInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              What Students <br />Can Present
            </motion.h2>
            
            <motion.p 
              className="text-gray-500 text-lg md:text-xl leading-relaxed mt-2 border-l-2 border-brand pl-6 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={presentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              Any innovative idea or simple model related to science, technology, environment, or social improvement. Expensive materials or professional models are not required.
            </motion.p>
          </div>

          {/* Presentation Forms Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-gray-200 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={presentInView ? "visible" : "hidden"}
          >
            {PRESENT_FORMS.map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-surface border-b border-r border-gray-200 p-10 flex flex-col gap-8 group hover:bg-brand transition-colors duration-500 cursor-pointer"
              >
                <span className="text-5xl font-black text-gray-200 group-hover:text-white/30 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                   <h3 className="text-2xl font-bold text-black group-hover:text-white tracking-tight transition-colors duration-500">{item.title}</h3>
                   <p className="text-gray-500 leading-relaxed text-sm group-hover:text-white/80 transition-colors duration-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Focus Points */}
          <motion.div 
            className="mt-12 border border-gray-200 bg-surface p-8 md:p-12 max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={presentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          >
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Students Should Focus On</span>
            <ul className="flex flex-col gap-3 mt-4">
              {FOCUS_POINTS.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </section>
    </>
  )
}
