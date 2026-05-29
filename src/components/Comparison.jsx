import { motion } from 'framer-motion'
import { X, Check } from 'lucide-react'

const comparisons = [
  ['Generic Solutions', 'Personalized Plans'],
  ['Jargon Overload', 'Plain Talk'],
  ['Boring Creativity', 'Bold Ideas'],
  ['Fluffy Metrics', 'Real ROI'],
  ['One-Time Campaigners', 'Long-Term Partners'],
  ['Hidden Costs', 'Transparent Pricing'],
  ['Outdated Methods', 'Innovative Tools'],
  ['Limited Scope', 'Full-Service Experts'],
  ['Reactive Tactics', 'Proactive Strategies'],
  ['Just Another Client', 'Passion & Care'],
]

export default function Comparison() {
  return (
    <section className="py-24 px-5" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-pill mx-auto w-fit">Our Difference</div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
          >
            While others copy and paste, we innovate and elevate.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden"
          style={{ border: '1px solid var(--color-border)' }}
        >
          {/* Header */}
          <div className="grid grid-cols-2">
            <div
              className="p-6 text-center font-semibold text-base"
              style={{ background: 'rgba(0,0,0,0.04)', borderRight: '1px solid var(--color-border)', color: 'var(--color-muted)' }}
            >
              Others
            </div>
            <div
              className="p-6 text-center font-semibold text-base"
              style={{ background: 'var(--color-dark)', color: 'var(--color-primary)' }}
            >
              Vesnex ✦
            </div>
          </div>

          {/* Rows */}
          {comparisons.map(([bad, good], i) => (
            <motion.div
              key={bad}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="grid grid-cols-2"
              style={{ borderTop: '1px solid var(--color-border)' }}
            >
              <div
                className="px-7 py-4 flex items-center gap-3 text-sm"
                style={{ borderRight: '1px solid var(--color-border)', color: 'var(--color-muted)' }}
              >
                <X size={15} className="flex-shrink-0" style={{ color: '#ff6b6b' }} />
                {bad}
              </div>
              <div
                className="px-7 py-4 flex items-center gap-3 text-sm font-medium"
                style={{ background: i % 2 === 0 ? 'rgba(245,255,75,0.06)' : 'transparent', color: 'var(--color-dark)' }}
              >
                <Check size={15} className="flex-shrink-0" style={{ color: '#22c55e' }} />
                {good}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
