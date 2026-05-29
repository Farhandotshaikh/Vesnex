import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Target, ScanEye, Scissors, HandCoins, Lightbulb } from 'lucide-react'


const benefits = [
  {
    icon: <Target />,
    title: 'Lead Generation on Autopilot',
    desc: 'We take care of generating leads while you focus on doing what you love—running your business!',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    icon: <ScanEye />,
    title: '24/7 Brand Visibility',
    desc: 'Your brand stays visible around the clock with our automated marketing strategies.',
    img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80',
  },
  {
    icon: <Scissors />,
    title: 'Tailored Solutions',
    desc: 'Every solution is tailored to fit your unique business needs—no cookie-cutter strategies here!',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  },
  {
    icon: <HandCoins />,
    title: 'Cost-Effective Results',
    desc: 'Get big agency results without breaking the bank. Quality never has to cost a fortune.',
    img: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&q=80',
  },
  {
    icon: <Lightbulb />,
    title: 'Bold Creative Ideas',
    desc: 'Our team comes up with out-of-the-box ideas to make your brand stand out from the crowd.',
    img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80',
  },
]

export default function Benefits() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + benefits.length) % benefits.length)
  const next = () => setActive((a) => (a + 1) % benefits.length)

  return (
    <section className="py-24 px-5 overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="section-pill">Benefits</div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight max-w-xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
          >
            See why partnering with us is the smartest move.
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {benefits.slice(0, 3).map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="rounded-3xl overflow-hidden hover-lift cursor-default"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={b.img}
                    alt={b.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="text-2xl mb-3">{b.icon}</div>
                  <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--color-dark)' }}>
                    {b.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Second row — mobile carousel, desktop static */}
          <div className="mt-5 hidden md:grid grid-cols-2 gap-5">
            {benefits.slice(3).map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="rounded-3xl overflow-hidden hover-lift cursor-default flex"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <div className="w-36 flex-shrink-0 overflow-hidden">
                  <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-2xl mb-2">{b.icon}</div>
                  <h3 className="font-semibold text-sm mb-1" style={{ color: 'var(--color-dark)' }}>
                    {b.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile carousel controls */}
          <div className="mt-5 md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl overflow-hidden"
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <div className="h-52 overflow-hidden">
                  <img src={benefits[active].img} alt={benefits[active].title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-2xl mb-3">{benefits[active].icon}</div>
                  <h3 className="font-semibold text-base mb-2">{benefits[active].title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{benefits[active].desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-3 mt-4 justify-center">
              <button onClick={prev} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--color-dark)', color: '#fff' }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
