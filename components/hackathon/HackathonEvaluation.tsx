'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const ROUNDS = [
  {
    round: 'Round 1',
    title: 'Idea & Solution Presentation',
    weight: '15%',
    maxMarks: '100 marks',
    criteria: [
      { name: 'Presentation of the Solution / Idea', desc: 'The basic solution provided by the team against the problem statement or theme' },
      { name: 'Innovation', desc: 'Uniqueness and creativity of the solution' },
      { name: 'Solution Approach', desc: 'The roadmap or framework that guides the development of a solution' },
      { name: 'Technical Soundness / Feasibility', desc: 'Strength of technical aspects and practicality of implementation' },
      { name: 'Execution Timeline', desc: 'Blueprint of prototype completion timeline w.r.t hackathon duration' },
    ],
  },
  {
    round: 'Round 2',
    title: 'Prototype Development & Integration',
    weight: '35%',
    maxMarks: '100 marks',
    criteria: [
      { name: 'Prototype Development', desc: 'Progress made in developing a working prototype' },
      { name: 'Improvement', desc: 'Changes or additions based on evaluator / mentor feedback' },
      { name: 'Integration', desc: 'How well different components work together' },
      { name: 'Usability', desc: 'User-friendliness and ease of adoption' },
      { name: 'Team Work', desc: 'Contribution of individual team members' },
    ],
  },
  {
    round: 'Round 3',
    title: 'Final Demo & Market Readiness',
    weight: '50%',
    maxMarks: '100 marks',
    criteria: [
      { name: 'Performance / Final Demo', desc: 'Efficiency and effectiveness in real-world scenarios. Clarity of presentation' },
      { name: 'User Experience & Design', desc: 'Quality of interaction and user ergonomics of the final product' },
      { name: 'Market Readiness / Impact', desc: 'Preparedness to enter the market and make an impact' },
      { name: 'Implementation Plan / Future Scope', desc: 'Strategy for putting the solution into action and future development' },
    ],
  },
]

const SCORING = [
  { label: 'Evaluators per round', value: '3' },
  { label: 'Max marks per round', value: '100' },
  { label: 'Weighted total', value: '100' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: 'easeOut' as const }
  },
}

export function HackathonEvaluation() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const roundsRef = useRef<HTMLDivElement>(null)
  const roundsInView = useInView(roundsRef, { once: true, amount: 0.05 })

  return (
    <section className="py-24 px-6 md:px-12 w-full bg-surface text-black relative z-10 border-y border-gray-200">
      <div className="max-w-[93%] mx-auto flex flex-col">
        
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={headerInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">
              Evaluation Framework
            </span>
            <span className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl font-black text-black leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={headerInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            How You&apos;re Scored
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg md:text-xl leading-relaxed mt-2 max-w-2xl px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Three progressive rounds. Three evaluators per round. Weighted scoring that rewards execution and market readiness over just ideation.
          </motion.p>
        </div>

        {/* Scoring Overview */}
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          {SCORING.map((s, i) => (
            <motion.div 
              key={i}
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={headerInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <span className="text-3xl md:text-4xl font-black text-brand">{s.value}</span>
              <span className="text-xs font-bold tracking-widest uppercase text-gray-400">{s.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Rounds */}
        <motion.div 
          ref={roundsRef}
          className="flex flex-col gap-0 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={roundsInView ? "visible" : "hidden"}
        >
          {ROUNDS.map((round, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="border border-gray-200 bg-white"
            >
              {/* Round Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 border-b border-gray-200 gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl md:text-6xl font-black text-gray-100">{String(i + 1).padStart(2, '0')}</span>
                  <div className="flex flex-col gap-1">
                    <span className="text-brand text-xs font-black tracking-widest uppercase">{round.round}</span>
                    <h3 className="text-xl md:text-2xl font-bold text-black leading-tight">{round.title}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl md:text-3xl font-black text-brand">{round.weight}</span>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">Weightage</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold text-gray-500">{round.maxMarks}</span>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">Max</span>
                  </div>
                </div>
              </div>

              {/* Criteria */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                {round.criteria.map((c, j) => (
                  <div 
                    key={j} 
                    className="p-6 border-b border-r border-gray-100 group hover:bg-brand hover:text-white transition-colors duration-500 cursor-pointer last:border-r-0"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-black text-brand group-hover:text-white/50 transition-colors duration-500 mt-0.5 shrink-0">
                        {String(j + 1).padStart(2, '0')}
                      </span>
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-sm font-bold group-hover:text-white transition-colors duration-500">{c.name}</h4>
                        <p className="text-xs text-gray-400 leading-relaxed group-hover:text-white/70 transition-colors duration-500">{c.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Formula */}
        <motion.div 
          className="mt-12 bg-white border border-gray-200 p-8 md:p-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={roundsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-3">Final Score Calculation</p>
          <p className="text-xl md:text-2xl font-black text-black tracking-tight">
            T = G<sub className="text-brand">1</sub> + G<sub className="text-brand">2</sub> + G<sub className="text-brand">3</sub>
            <span className="text-gray-300 mx-3">|</span>
            <span className="text-brand">Maximum = 100</span>
          </p>
          <p className="text-sm text-gray-400 mt-3 max-w-xl mx-auto leading-relaxed">
            Each round is evaluated by three independent evaluators. Scores are averaged and weighted according to round importance.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
