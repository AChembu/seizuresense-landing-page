import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M2 12h3l3-8 4 16 4-12 3 4h3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Real-Time EEG Analysis',
    description: 'Processes 178 samples per second through advanced signal processing pipelines with time and frequency-domain feature extraction.',
    color: 'brand',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    title: 'GPS Location Sharing',
    description: 'Automatically shares patient location with caregivers during seizure events via Google Maps integration. Privacy-first design.',
    color: 'neural',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M9.5 2A2.5 2.5 0 0112 4.5V6h4a2 2 0 012 2v10a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2h4V4.5A2.5 2.5 0 009.5 2z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 14l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Multi-Channel Alerts',
    description: 'WhatsApp notifications via Twilio, ESP32 hardware buzzer, and dashboard alerts ensure no seizure goes unnoticed.',
    color: 'brand',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-7.07l-2.83 2.83M9.76 14.24l-2.83 2.83m11.14 0l-2.83-2.83M9.76 9.76L6.93 6.93" strokeLinecap="round" />
      </svg>
    ),
    title: 'XGBoost ML Engine',
    description: '11-dimensional feature vectors processed through a gradient boosting model delivering 98.74% accuracy with sub-50ms inference.',
    color: 'neural',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 12h10M12 7v10" strokeLinecap="round" />
      </svg>
    ),
    title: 'Clinical Reporting',
    description: 'Generate medical-grade reports with detection timelines, pattern analysis, and exportable data in CSV or JSON formats.',
    color: 'brand',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0120 10.2C20 17.5 12 22 12 22z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 13a3 3 0 100-6 3 3 0 000 6z" />
      </svg>
    ),
    title: 'Privacy First',
    description: 'All EEG data processed locally. No cloud dependency. Location shared only during seizure events with temporary storage.',
    color: 'neural',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const isBrand = feature.color === 'brand'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-brand-500/20 transition-all duration-500 h-full">
        {/* Hover gradient */}
        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          isBrand
            ? 'bg-gradient-to-br from-brand-500/5 to-transparent'
            : 'bg-gradient-to-br from-neural-500/5 to-transparent'
        }`} />

        <div className="relative">
          {/* Icon */}
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
            isBrand
              ? 'bg-brand-500/10 text-brand-400'
              : 'bg-neural-500/10 text-neural-400'
          }`}>
            {feature.icon}
          </div>

          <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/20 bg-brand-500/5 mb-4"
          >
            <span className="text-xs font-medium text-brand-400 uppercase tracking-wider">Features</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Everything you need for
            <br />
            <span className="bg-gradient-to-r from-brand-400 to-neural-400 bg-clip-text text-transparent">
              seizure monitoring
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto"
          >
            A comprehensive system combining signal processing, machine learning,
            and multi-channel alerts for accessible home monitoring.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
