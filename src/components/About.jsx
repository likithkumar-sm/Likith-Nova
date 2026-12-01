import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper, { SectionHeading } from './SectionWrapper'
import { personalInfo } from '../data/portfolio'

const stats = [
  { label: 'CGPA', value: '7.6' },
  { label: 'Graduation', value: '2029' },
  { label: 'Projects', value: '1+' },
  { label: 'Certifications', value: '2' },
]

function StatCard({ label, value, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-2xl p-6 text-center glow-sm"
    >
      <div className="text-3xl font-black gradient-text mb-1">{value}</div>
      <div className="text-xs text-white/40 font-mono tracking-wider uppercase">{label}</div>
    </motion.div>
  )
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label="About Me"
        title="Who I Am"
        subtitle="A passionate learner building the foundation of a software engineering career."
      />

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="space-y-6">
          <p className="text-white/70 leading-relaxed text-base">
            {personalInfo.bio}
          </p>
          <div className="space-y-3">
            {[
              { icon: '🎓', text: 'B.E. CSE at PESITM, Shivamogga (VTU)' },
              { icon: '💡', text: 'Passionate about AI, software development & emerging tech' },
              { icon: '🚀', text: 'SIH 2026 hackathon participant' },
              { icon: '📍', text: personalInfo.location },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 text-white/60 text-sm"
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Contact links */}
          <div className="flex gap-4 pt-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-indigo-400 hover:text-indigo-300 text-sm font-mono flex items-center gap-2 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {personalInfo.email}
            </a>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
        </div>
      </div>
    </SectionWrapper>
  )
}
