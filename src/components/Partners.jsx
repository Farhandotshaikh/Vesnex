import { motion } from 'framer-motion'

const partners = [
  { name: 'Vercel', logo: '▲ Vercel' },
  { name: 'Stripe', logo: '≡ Stripe' },
  { name: 'Figma', logo: '◈ Figma' },
  { name: 'Notion', logo: '◻ Notion' },
  { name: 'Framer', logo: '◈ Framer' },
  { name: 'HubSpot', logo: '⊛ HubSpot' },
  { name: 'Shopify', logo: '≎ Shopify' },
]

const repeated = [...partners, ...partners]

export default function Partners() {
  return (
    <section className="py-16 overflow-hidden" style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p
          className="text-center text-lg font-medium mb-12"
          style={{ color: 'var(--color-text)' }}
        >
          We don't just work together—we grow together.
        </p>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, var(--color-bg), transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, var(--color-bg), transparent)' }} />

          <div className="marquee-track">
            {repeated.map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-center mx-10 flex-shrink-0"
              >
                <span
                  className="text-3xl font-semibold whitespace-nowrap tracking-tight"
                  style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
                >
                  {p.logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
