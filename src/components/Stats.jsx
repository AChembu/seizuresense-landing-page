import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function AnimatedNumber({ value, suffix = '', prefix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    })
    return controls.stop
  }, [inView, value])

  return (
    <span ref={ref}>
      {prefix}{decimals > 0 ? display.toFixed(decimals) : Math.round(display)}{suffix}
    </span>
  )
}

const stats = [
  {
    value: 98.74,
    suffix: '%',
    decimals: 2,
    label: 'Detection Accuracy',
    sublabel: 'XGBoost model on test data',
    color: 'brand',
  },
  {
    value: 50,
    prefix: '<',
    suffix: 'ms',
    decimals: 0,
    label: 'Inference Latency',
    sublabel: 'Per-sample classification',
    color: 'neural',
  },
  {
    value: 178,
    suffix: ' Hz',
    decimals: 0,
    label: 'Sampling Rate',
    sublabel: 'Continuous EEG processing',
    color: 'brand',
  },
  {
    value: 11,
    suffix: '',
    decimals: 0,
    label: 'Extracted Features',
    sublabel: 'Time & frequency domain',
    color: 'neural',
  },
  {
    value: 5,
    suffix: '',
    decimals: 0,
    label: 'Brainwave Bands',
    sublabel: 'Delta through Gamma',
    color: 'brand',
  },
  {
    value: 100,
    prefix: '<',
    suffix: 'ms',
    decimals: 0,
    label: 'Total System Latency',
    sublabel: 'Signal to alert delivery',
    color: 'neural',
  },
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="stats" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(59,130,246,0.04)_0%,_transparent_50%)]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neural-500/20 bg-neural-500/5 mb-4"
          >
            <span className="text-xs font-medium text-neural-400 uppercase tracking-wider">Performance</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Built for{' '}
            <span className="bg-gradient-to-r from-neural-400 to-brand-400 bg-clip-text text-transparent">
              medical-grade
            </span>
            {' '}reliability
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, i) => {
            const isBrand = stat.color === 'brand'
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
              >
                <div className={`text-4xl md:text-5xl font-bold mb-2 tracking-tight ${
                  isBrand ? 'text-brand-400' : 'text-neural-400'
                }`}>
                  <AnimatedNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix || ''}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="text-white font-medium text-sm">{stat.label}</div>
                <div className="text-gray-500 text-xs mt-1">{stat.sublabel}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
