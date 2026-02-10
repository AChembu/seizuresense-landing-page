import { motion } from 'framer-motion'
import EEGCanvas from './EEGCanvas'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background EEG visualization */}
      <div className="absolute inset-0 opacity-40">
        <EEGCanvas />
      </div>

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-transparent to-dark-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.08)_0%,_transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-500/20 bg-brand-500/5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
          </span>
          <span className="text-sm text-brand-300 font-medium">Real-Time EEG Monitoring</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-white">Detect seizures</span>
          <br />
          <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-neural-400 bg-clip-text text-transparent">
            before they happen
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          SeizureSense analyzes EEG brainwaves at 178 Hz using machine learning
          to detect epileptic seizures with{' '}
          <span className="text-brand-400 font-semibold">98.74% accuracy</span>{' '}
          and alerts caregivers in under 100ms.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#cta"
            className="group relative px-8 py-3.5 rounded-xl bg-brand-500 text-dark-900 font-semibold text-sm hover:bg-brand-400 transition-all duration-300 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
          >
            <span className="relative z-10">Get Started</span>
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-3.5 rounded-xl border border-white/10 text-gray-300 font-medium text-sm hover:border-brand-500/30 hover:text-brand-400 transition-all duration-300 backdrop-blur-sm"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Floating stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-20 grid grid-cols-3 gap-6 max-w-xl mx-auto"
        >
          {[
            { value: '98.74%', label: 'Accuracy' },
            { value: '<100ms', label: 'Latency' },
            { value: '178 Hz', label: 'Sample Rate' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade for scroll transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border-2 border-white/20 flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-brand-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
