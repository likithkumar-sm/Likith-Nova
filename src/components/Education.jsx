import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeading } from './SectionWrapper'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <SectionWrapper id="education" className="bg-white/[0.01]">
      <SectionHeading
        label="Education"
        title="Academic Background"
        subtitle="Building strong fundamentals in Computer Science and Engineering."
      />

      <div className="max-w-3xl mx-auto">
        {education.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass rounded-2xl p-8 relative overflow-hidden"
          >
            {/* Decorative gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-lg">
                    BE
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                    <p className="text-indigo-400 font-medium text-sm">{edu.field}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono border border-blue-500/30 bg-blue-500/10 text-blue-300">
                  {edu.status}
                </span>
              </div>

              {/* Details grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Institution', value: edu.institution },
                  { label: 'University', value: edu.university },
                  { label: 'Location', value: edu.location },
                  { label: 'Duration', value: edu.duration },
                  { label: 'Expected Graduation', value: edu.graduation },
                  { label: 'CGPA', value: edu.cgpa },
                ].map(item => (
                  <div key={item.label} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                    <p className="text-xs font-mono text-white/30 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-white/80 text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
