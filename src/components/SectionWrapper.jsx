import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function SectionWrapper({ id, children, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id={id} className={`py-24 px-4 ${className}`}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-6xl mx-auto"
      >
        {children}
      </motion.div>
    </section>
  )
}

export function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 tracking-widest uppercase mb-4">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">{title}</h2>
      {subtitle && <p className="text-white/40 max-w-xl mx-auto">{subtitle}</p>}
    </div>
  )
}
