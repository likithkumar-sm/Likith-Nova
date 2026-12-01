import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { personalInfo } from '../data/portfolio'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
    >
      {/* Radial glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div {...fadeUp(0.1)} className="mb-6 inline-flex">
          <span className="px-4 py-1.5 rounded-full text-xs font-mono font-medium border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 tracking-widest uppercase">
            Available for Internships
          </span>
        </motion.div>

        {/* Avatar placeholder */}
        <motion.div {...fadeUp(0.2)} className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 p-0.5 glow">
              <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center">
                <span className="text-4xl font-black gradient-text">LK</span>
              </div>
            </div>
            {/* Online dot */}
            <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#030303]" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.3)} className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 tracking-tight">
          <span className="text-white">Likith Kumar</span>{' '}
          <span className="gradient-text text-glow">S M</span>
        </motion.h1>

        {/* Title */}
        <motion.p {...fadeUp(0.4)} className="text-xl sm:text-2xl font-light text-white/60 mb-4">
          Computer Science Engineering Student
        </motion.p>

        {/* Tagline */}
        <motion.p {...fadeUp(0.5)} className="text-base sm:text-lg text-white/40 font-mono max-w-2xl mx-auto mb-10">
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.6)} className="flex flex-wrap gap-4 justify-center">
          <a
            href={personalInfo.resumeUrl}
            download
            className="group relative px-7 py-3.5 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-300 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </span>
          </a>

          <Link
            to="projects"
            smooth
            duration={500}
            offset={-64}
            className="group px-7 py-3.5 rounded-xl font-semibold text-sm cursor-pointer transition-all duration-300 border border-white/10 bg-white/5 hover:bg-white/10 text-white hover:-translate-y-0.5 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            View Projects
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-white/20"
          >
            <span className="text-xs font-mono tracking-widest">scroll</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
