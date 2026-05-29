import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    id: 'custom-web',
    title: 'Custom Web Development',
    desc: "We build fast, modern, and fully custom websites tailored to your business goals. From sleek landing pages to scalable business platforms, our custom web solutions are designed for performance, user experience, and long-term growth.",
    tags: ['Custom Website Development', 'Responsive Design', 'UI/UX Optimization', 'Performance Optimization', 'SEO Friendly', 'Scalable Architecture'],
    img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&q=80',
  },
  {
    id: 'wordpress',
    title: 'WordPress Development',
    desc: "Need a flexible and easy-to-manage website? Our WordPress Development services help businesses create powerful websites with custom themes, plugins, and optimized performance—perfect for blogs, business sites, and service-based brands.",
    tags: ['Custom WordPress Websites', 'Theme Development', 'Plugin Integration', 'WooCommerce Setup', 'CMS Management', 'Website Optimization'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80',
  },
  {
    id: 'shopify',
    title: 'Shopify Development',
    desc: "Launch and grow your online store with high-converting Shopify solutions. We create clean, conversion-focused Shopify stores that deliver smooth shopping experiences, secure payments, and easy product management.",
    tags: ['Custom Shopify Store', 'E-Commerce Development', 'Shopify Theme Customization', 'Payment Gateway Integration', 'Product Page Optimization', 'Mobile Commerce'],
    img: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900&q=80',
  },
]

export default function Services() {
  const [open, setOpen] = useState('custom-web')

  return (
    <section id="services" className="py-24 px-5" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="section-pill">Our Services</div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight max-w-xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
          >
            Services designed to help your brand shine brighter.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Tab list */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {services.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => setOpen(s.id)}
                className="text-left px-5 py-4 rounded-2xl flex items-center justify-between transition-all duration-200 group"
                style={{
                  background: open === s.id ? 'var(--color-dark)' : 'var(--color-surface)',
                  color: open === s.id ? '#fff' : 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <span className="text-sm font-medium">{s.title}</span>
                <ArrowUpRight
                  size={16}
                  className="opacity-50 group-hover:opacity-100 transition-opacity"
                  style={{ color: open === s.id ? 'var(--color-primary)' : 'currentColor' }}
                />
              </motion.button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {services.filter((s) => s.id === open).map((s) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl overflow-hidden"
                  style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <h3
                      className="text-xl font-semibold mb-3"
                      style={{ color: 'var(--color-dark)', fontFamily: 'var(--font-display)' }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--color-muted)' }}>
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {s.tags.map((t) => (
                        <span key={t} className="tag-pill">{t}</span>
                      ))}
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105"
                      style={{ background: 'var(--color-dark)', color: '#fff' }}
                    >
                      Get Started
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
