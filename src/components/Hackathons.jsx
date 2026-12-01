import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeading } from './SectionWrapper'
import { hackathons } from '../data/portfolio'

export default function Hackathons() {
  return (
    <SectionWrapper id="hackathons" className="bg-white/[0.01]">
      <SectionHeading
        label="Hackathons"
        title="Competitive Coding"
        subtitle="Real-world problem solving under pressure."
      />

      <div className="max-w-3xl mx-auto space-y-6">
        {hackathons.map((h, i) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass rounded-2xl p-8 relative overflow-hidden group hover:-translate-y-0.5 transition-transform duration-300 glow-sm"
          >
            {/* Background accent */}
            <div className="absolute right-0 top-0 w-40 h-40 bg-indigo-600/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-600/10 transition-colors" />

            <div className="relative z-10 flex flex-col sm:flex-row gap-6">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center text-2xl">
                  🏆
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">{h.name}</h3>
                    <p className="text-xs text-white/40 font-mono mt-0.5">{h.organizer}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                      {h.year}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono border border-green-500/30 bg-green-500/10 text-green-300">
                      {h.achievement}
                    </span>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{h.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
