import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Signal Acquisition',
    description: 'EEG brainwave signals are captured at 178 Hz sampling rate through compatible headsets or our synthetic generator for testing.',
    detail: '178 samples/sec',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M2 12h3l3-8 4 16 4-12 3 4h3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Feature Extraction',
    description: 'Each 1-second window is transformed into 11 features: 6 time-domain (mean, std, RMS, kurtosis, skewness, peak-to-peak) and 5 frequency-domain bandpowers.',
    detail: '11 features',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'ML Classification',
    description: 'XGBoost model processes the feature vector in under 50ms, outputting a seizure probability from 0.0 to 1.0 with 98.74% accuracy.',
    detail: '<50ms inference',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4m0 12v4m10-10h-4M6 12H2" strokeLinecap="round" />
        <path d="M17.07 6.93l-2.83 2.83M9.76 14.24l-2.83 2.83m11.14 0l-2.83-2.83M9.76 9.76L6.93 6.93" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Smart Alert Logic',
    description: 'Debouncing requires 3 consecutive detections above 70% threshold. Edge detection prevents alert spam with 30s cooldowns.',
    detail: '3x confirmation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Instant Alerts',
    description: 'Multi-channel notification system sends WhatsApp messages, triggers ESP32 buzzer, and shows dashboard alerts with GPS location.',
    detail: '<100ms total',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" />
      </svg>
    ),
  },
]

function StepCard({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex gap-6"
    >
      {/* Timeline */}
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
          {step.icon}
        </div>
        {index < steps.length - 1 && (
          <div className="w-px flex-1 bg-gradient-to-b from-brand-500/20 to-transparent mt-3" />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono text-brand-500/60">{step.number}</span>
          <h3 className="text-xl font-semibold text-white">{step.title}</h3>
          <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-brand-500/10 text-brand-400 text-xs font-mono">
            {step.detail}
          </span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed max-w-lg">{step.description}</p>
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(16,185,129,0.04)_0%,_transparent_50%)]" />

      <div className="max-w-4xl mx-auto relative">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/20 bg-brand-500/5 mb-4"
          >
            <span className="text-xs font-medium text-brand-400 uppercase tracking-wider">Pipeline</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            From brainwave to{' '}
            <span className="bg-gradient-to-r from-brand-400 to-neural-400 bg-clip-text text-transparent">
              alert
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-lg mx-auto"
          >
            Five stages process raw EEG data into actionable alerts, all in under 100 milliseconds.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="max-w-2xl mx-auto">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
