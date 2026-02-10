import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const bands = [
  { name: 'Delta', range: '0.5-4 Hz', description: 'Deep sleep, unconscious states', width: '85%', color: 'from-violet-600 to-violet-400' },
  { name: 'Theta', range: '4-8 Hz', description: 'Drowsiness, meditation', width: '70%', color: 'from-blue-600 to-blue-400' },
  { name: 'Alpha', range: '8-13 Hz', description: 'Relaxed, eyes-closed state', width: '55%', color: 'from-brand-600 to-brand-400' },
  { name: 'Beta', range: '13-30 Hz', description: 'Active thinking, focus', width: '40%', color: 'from-yellow-600 to-yellow-400' },
  { name: 'Gamma', range: '30-45 Hz', description: 'High-level cognition', width: '25%', color: 'from-red-500 to-orange-400' },
]

export default function BrainwaveBands() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/20 bg-brand-500/5 mb-4"
          >
            <span className="text-xs font-medium text-brand-400 uppercase tracking-wider">Signal Analysis</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Five brainwave{' '}
            <span className="bg-gradient-to-r from-violet-400 via-brand-400 to-orange-400 bg-clip-text text-transparent">
              frequencies
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-lg mx-auto"
          >
            Welch's Power Spectral Density method extracts bandpower from each frequency range to build a comprehensive neural signature.
          </motion.p>
        </div>

        {/* Band bars */}
        <div className="space-y-4">
          {bands.map((band, i) => (
            <motion.div
              key={band.name}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="group flex items-center gap-4"
            >
              <div className="w-16 sm:w-20 shrink-0 text-right">
                <span className="text-sm font-semibold text-white">{band.name}</span>
              </div>
              <div className="flex-1 relative">
                <div className="h-10 rounded-lg bg-white/[0.03] border border-white/[0.05] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: band.width } : { width: 0 }}
                    transition={{ duration: 1.2, delay: 0.4 + i * 0.15, ease: 'easeOut' }}
                    className={`h-full rounded-lg bg-gradient-to-r ${band.color} opacity-60 group-hover:opacity-80 transition-opacity`}
                  />
                </div>
              </div>
              <div className="hidden sm:block w-48 shrink-0">
                <span className="text-xs font-mono text-gray-500">{band.range}</span>
                <span className="text-xs text-gray-600 ml-2">{band.description}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
