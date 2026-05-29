import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Discover & Strategize',
    desc: 'We dive deep into understanding your brand, goals, and audience. Through collaborative discussions and research, we craft a clear roadmap tailored to your needs.',
    color: 'var(--color-primary)',
  },
  {
    num: '02',
    title: 'Build & Launch',
    desc: 'Our creative team gets to work, blending innovation with strategy to design visuals, content, and assets that resonate with your brand. Every detail is refined to perfection.',
    color: 'var(--color-surface)',
  },
  {
    num: '03',
    title: 'Test & Validate',
    desc: 'Before launch, we rigorously test everything—from performance and responsiveness to messaging clarity. Nothing ships unless it meets our high standards.',
    color: 'var(--color-surface)',
  },
  {
    num: '04',
    title: 'Refine & Grow',
    desc: "We don't stop at the launch. We analyze performance, gather feedback, and fine-tune to ensure your brand keeps evolving and thriving in the digital landscape.",
    color: 'var(--color-surface)',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 px-5" style={{ background: 'var(--color-dark)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div
            className="section-pill"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)' }}
          >
            Our Work Process
          </div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight max-w-xl text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            From idea to impact — our process makes it easy, exciting, and effective!
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="rounded-3xl p-7 flex flex-col justify-between hover-lift"
              style={{
                background: i === 0 || i === 2 ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.08)',
                minHeight: '260px',
              }}
            >
              <div
                className="text-4xl font-light mb-6"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: i === 0 || i === 2 ? 'var(--color-dark)' : 'rgba(255,255,255,0.2)',
                }}
              >
                {s.num}
              </div>
              <div>
                <h3
                  className="font-semibold text-base mb-3"
                  style={{ color: i === 0 || i === 2 ? 'var(--color-dark)' : '#fff' }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: i === 0 || i === 2 ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.5)' }}
                >
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
