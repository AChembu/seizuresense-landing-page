import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import EEGCanvas from './EEGCanvas'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="cta" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto relative">
        <div ref={ref} className="relative rounded-3xl overflow-hidden border border-brand-500/10">
          {/* Background EEG */}
          <div className="absolute inset-0 opacity-20">
            <EEGCanvas />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-dark-800/95 via-dark-900/90 to-dark-800/95" />

          {/* Content */}
          <div className="relative p-10 md:p-16 text-center">
            {/* Pulse rings */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="rgb(16, 185, 129)" strokeWidth="1.5" className="w-7 h-7">
                    <path d="M2 12h3l3-8 4 16 4-12 3 4h3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="absolute inset-0 rounded-full border border-brand-500/20 pulse-ring" />
                <div className="absolute inset-0 rounded-full border border-brand-500/10 pulse-ring-delay" />
              </div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold text-white mb-4"
            >
              Ready to make seizure
              <br />
              monitoring{' '}
              <span className="bg-gradient-to-r from-brand-400 to-neural-400 bg-clip-text text-transparent">
                accessible
              </span>
              ?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-400 max-w-lg mx-auto mb-8"
            >
              SeizureSense bridges the gap between expensive hospital equipment and
              accessible home monitoring. Open source, privacy-first, and built for everyone.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a
                href="https://github.com/AChembu/SeizureSense_main"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl bg-brand-500 text-dark-900 font-semibold text-sm hover:bg-brand-400 transition-all duration-300 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
              >
                View on GitHub
              </a>
              <a
                href="#"
                className="px-8 py-3.5 rounded-xl border border-white/10 text-gray-300 font-medium text-sm hover:border-brand-500/30 hover:text-brand-400 transition-all duration-300"
              >
                Read the Docs
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
