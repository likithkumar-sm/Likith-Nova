import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeading } from './SectionWrapper'
import { certifications } from '../data/portfolio'

const certIcons = {
  ai: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
    </svg>
  ),
  tools: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
}

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <SectionHeading
        label="Certifications"
        title="Credentials Earned"
        subtitle="Courses and programs that expanded my technical knowledge."
      />

      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass rounded-2xl p-7 group hover:-translate-y-1 transition-all duration-300 glow-sm"
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              {certIcons[cert.icon]}
            </div>

            {/* Badge */}
            <div className="mb-3">
              <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-green-500/10 border border-green-500/20 text-green-400">
                ✓ Certified
              </span>
            </div>

            <h3 className="text-base font-bold text-white mb-2">{cert.title}</h3>

            <div className="flex justify-between items-center text-xs text-white/40 font-mono mb-4">
              <span>{cert.issuer}</span>
              <span>{cert.date}</span>
            </div>

            <p className="text-white/55 text-sm leading-relaxed">{cert.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
