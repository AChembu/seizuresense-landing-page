import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const categories = [
  {
    title: 'Backend',
    items: ['Python 3.13', 'Flask', 'XGBoost', 'NumPy', 'SciPy', 'Pandas', 'scikit-learn'],
  },
  {
    title: 'Frontend',
    items: ['React 19', 'Chart.js', 'Socket.IO', 'Axios', 'Recharts'],
  },
  {
    title: 'Hardware & IoT',
    items: ['ESP32', 'Emotiv EPOC', 'pyserial', 'USB Serial'],
  },
  {
    title: 'Services',
    items: ['Twilio API', 'Google Maps', 'Geolocation API', 'WebSocket'],
  },
]

export default function TechStack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="tech" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/20 bg-brand-500/5 mb-4"
          >
            <span className="text-xs font-medium text-brand-400 uppercase tracking-wider">Technology</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Powered by{' '}
            <span className="bg-gradient-to-r from-brand-400 to-neural-400 bg-clip-text text-transparent">
              modern tech
            </span>
          </motion.h2>
        </div>

        {/* Tech grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + catIdx * 0.1 }}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
            >
              <h3 className="text-sm font-semibold text-brand-400 uppercase tracking-wider mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs font-mono text-gray-300 bg-white/[0.04] border border-white/[0.06] rounded-lg hover:border-brand-500/30 hover:text-brand-300 transition-all duration-200 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture diagram hint */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] font-mono text-xs text-gray-500 overflow-x-auto"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-2 text-gray-600">system-architecture</span>
          </div>
          <pre className="text-brand-500/40 leading-relaxed whitespace-pre">
{`EEG Signal (178 Hz)
  │
  ├─── Preprocessing ─── Feature Extraction (11D)
  │                              │
  │                     XGBoost Model (98.74%)
  │                              │
  │                     Alert Decision Logic
  │                              │
  ├─── WhatsApp ───── ESP32 Buzzer ───── Dashboard
  │
  └─── WebSocket (5-20 Hz) ──── React Frontend`}
          </pre>
        </motion.div>
      </div>
    </section>
  )
}
