import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeading } from './SectionWrapper'
import { skills } from '../data/portfolio'

function SkillBar({ name, level, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="mb-5"
    >
      <div className="flex justify-between mb-2">
        <span className="text-white/80 text-sm font-medium">{name}</span>
        <span className="text-indigo-400 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
        />
      </div>
    </motion.div>
  )
}

const categoryIcons = {
  code: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  book: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
}

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-white/[0.01]">
      <SectionHeading
        label="Technical Skills"
        title="What I Know"
        subtitle="Core programming languages and areas I'm actively developing."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.15 }}
            className="glass rounded-2xl p-8 glow-sm"
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400">
                {categoryIcons[group.icon]}
              </span>
              <h3 className="font-semibold text-white/90">{group.category}</h3>
            </div>
            {group.items.map((skill, si) => (
              <SkillBar key={skill.name} {...skill} index={si} />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Tech badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex flex-wrap gap-3 justify-center"
      >
        {['C', 'Python', 'Java', 'AI/ML', 'DSA', 'Git', 'Linux'].map(tech => (
          <span
            key={tech}
            className="px-4 py-2 rounded-full text-xs font-mono font-medium border border-white/10 bg-white/5 text-white/60 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors cursor-default"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
