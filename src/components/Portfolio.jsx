import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Frostify — Redefining Ice Cream Cool',
    tags: ['Branding', 'Packaging', 'Strategy', 'Digital Presence'],
    img: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&q=80',
    link: '#',
    wide: false,
  },
  {
    title: 'CritterShield — Pest Solutions Rebranding',
    tags: ['Discovery & Research', 'Website Design', 'Content Strategy', 'SEO & Marketing'],
    img: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=1200&q=80',
    link: '#',
    wide: false,
  },
  {
    title: 'How we drove 40% more client engagement for an Agency',
    tags: ['UX Research', 'UI Design', 'Development', 'Content Strategy', 'SEO'],
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
    link: '#',
    wide: true,
  },
]

export default function Portfolio() {
  return (
    <section id="projects" className="py-24 px-5" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="section-pill">Our Portfolio</div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight max-w-2xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
          >
            Explore the projects where we played, experimented, and built something amazing.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.slice(0, 2).map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="rounded-3xl overflow-hidden hover-lift group"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <div className="h-52 overflow-hidden relative">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <h3
                    className="font-semibold text-base leading-snug"
                    style={{ color: 'var(--color-dark)', fontFamily: 'var(--font-display)' }}
                  >
                    {p.title}
                  </h3>
                  <a
                    href={p.link}
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: 'var(--color-dark)', color: '#fff' }}
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Wide project */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.24, duration: 0.7 }}
            className="md:col-span-2 rounded-3xl overflow-hidden hover-lift group"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <div className="h-72 overflow-hidden relative">
              <img
                src={projects[2].img}
                alt={projects[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {projects[2].tags.map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
                <h3
                  className="font-semibold text-lg leading-snug max-w-lg"
                  style={{ color: 'var(--color-dark)', fontFamily: 'var(--font-display)' }}
                >
                  {projects[2].title}
                </h3>
              </div>
              <a
                href={projects[2].link}
                className="flex-shrink-0 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105"
                style={{ background: 'var(--color-dark)', color: '#fff' }}
              >
                View Case Study
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
