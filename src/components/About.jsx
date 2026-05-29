import { motion } from 'framer-motion'
import { Linkedin } from 'lucide-react'

const team = [
  {
    label: 'Creative Wizard',
    name: 'Zephyr Callahan',
    role: 'Lead Designer / Brand Strategist',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
  },
  {
    label: 'Strategy Genius',
    name: 'Thane Vesper',
    role: 'Business Development Manager',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
  },
  {
    label: 'Tech Alchemist',
    name: 'Leander Frost',
    role: 'Lead Developer',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-5" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-pill">About Us</div>
            <h2
              className="text-4xl md:text-5xl font-light leading-tight mb-6"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
            >
              We started small and dreamed{' '}
              <em>very</em> big.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--color-muted)' }}>
              We started as a small group of passionate creators who believed that great ideas deserve bold execution. What began over coffee-fueled brainstorming sessions has grown into a thriving digital agency dedicated to helping brands stand out.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
              Our mission is simple: to craft creative, impactful solutions that drive results. With a vision to empower businesses to shine in a crowded world, we combine strategy, design, and a touch of magic to bring your ideas to life.
            </p>
          </motion.div>
        </div>

        {/* Team */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="rounded-3xl overflow-hidden hover-lift group"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute top-3 left-3 text-xs font-medium px-3 py-1.5 rounded-full"
                  style={{ background: 'var(--color-primary)', color: 'var(--color-dark)' }}
                >
                  {m.label}
                </div>
              </div>
              <div className="p-5 flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: 'var(--color-dark)' }}>{m.name}</h3>
                  <p className="text-xs mt-1" style={{ color: 'var(--color-muted)' }}>{m.role}</p>
                </div>
                <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: 'var(--color-dark)', color: '#fff' }}>
                  <Linkedin size={13} />
                </a>
              </div>
            </motion.div>
          ))}

          {/* Join us card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.36, duration: 0.6 }}
            className="rounded-3xl p-8 flex flex-col justify-between hover-lift"
            style={{ background: 'var(--color-primary)', border: '1px solid transparent' }}
          >
            <div className="text-4xl mb-4">✦</div>
            <div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
              >
                You can be here
              </h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(0,0,0,0.6)' }}>
                We value curiosity, collaboration, and a can-do attitude. Oh, and coffee—lots of coffee.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105"
                style={{ background: 'var(--color-dark)', color: '#fff' }}
              >
                Join Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
