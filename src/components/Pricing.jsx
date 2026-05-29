import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Marketing Momentum',
    desc: 'Small to medium-sized businesses looking to build and sustain a consistent online presence.',
    monthly: 299,
    yearly: 209,
    period: '/month',
    badge: null,
    features: [
      'Social Media Management (3 platforms, 12 posts/mo)',
      'Monthly Email Marketing (up to 3 campaigns)',
      'Blog Content Creation (2 articles/month)',
      'Basic Analytics Report with Insights',
      'Post Scheduling and Optimization',
      'Quarterly Competitor Analysis',
      'Engagement Monitoring & Response',
    ],
  },
  {
    name: 'Website Care Pro',
    desc: 'Businesses aiming to improve visibility and climb search engine rankings steadily.',
    monthly: 499,
    yearly: 299,
    period: '/month',
    badge: 'Most Popular',
    features: [
      'Regular Updates & Maintenance',
      'Security Monitoring and Bug Fixes',
      'Performance Optimization',
      'Comprehensive SEO Strategy',
      'Keyword Research & Implementation',
      'Monthly Performance Report',
      'Local SEO Optimization',
      'Technical SEO Audit and Fixes',
      'Schema Markup Integration',
    ],
  },
  {
    name: 'Brand Builder Package',
    desc: 'Entrepreneurs and startups ready to establish or refresh their brand identity.',
    monthly: 999,
    yearly: 699,
    period: '/project',
    badge: null,
    features: [
      'Logo Design (3 concepts)',
      'Brand Style Guide',
      'Business Card Design',
      'Social Media Profile Branding',
      'Email Signature Design',
      'Presentation Template',
      'Print-Ready Marketing Files',
    ],
  },
  {
    name: 'Custom Package',
    monthly: 5000,
    yearly: 4000,
    desc: 'Businesses with unique needs that require a customized, holistic digital strategy.',
    period: '/project',
    badge: 'Enterprise',
    features: [
      'Comprehensive Business Analysis',
      'Custom Strategy Development',
      'Dedicated Account Manager',
      'Monthly Check-ins & Adjustments',
      'Advanced Analytics and Reporting',
      'Campaign Management for Paid Ads',
      'Personalized Team Training',
      'Direct Support via Email or Phone',
    ],
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="py-24 px-5" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="section-pill mx-auto w-fit">Pricing Plans</div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
          >
            Affordable, transparent pricing tailored to your business.
          </h2>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-full" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
            <button
              onClick={() => setYearly(false)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: !yearly ? 'var(--color-dark)' : 'transparent',
                color: !yearly ? '#fff' : 'var(--color-muted)',
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2"
              style={{
                background: yearly ? 'var(--color-dark)' : 'transparent',
                color: yearly ? '#fff' : 'var(--color-muted)',
              }}
            >
              Yearly
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--color-primary)', color: 'var(--color-dark)' }}>
                Save 30%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((p, i) => {
            const isHighlighted = p.badge === 'Most Popular'
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="rounded-3xl p-6 flex flex-col hover-lift"
                style={{
                  background: isHighlighted ? 'var(--color-dark)' : 'var(--color-surface)',
                  border: isHighlighted ? 'none' : '1px solid var(--color-border)',
                  color: isHighlighted ? '#fff' : 'var(--color-text)',
                }}
              >
                {p.badge && (
                  <div
                    className="self-start mb-4 text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: isHighlighted ? 'var(--color-primary)' : 'rgba(0,0,0,0.06)',
                      color: isHighlighted ? 'var(--color-dark)' : 'var(--color-muted)',
                    }}
                  >
                    {p.badge}
                  </div>
                )}

                <h3
                  className="font-semibold text-base mb-2"
                  style={{ fontFamily: 'var(--font-display)', color: isHighlighted ? '#fff' : 'var(--color-dark)' }}
                >
                  {p.name}
                </h3>

                <p className="text-xs mb-5 leading-relaxed" style={{ color: isHighlighted ? 'rgba(255,255,255,0.55)' : 'var(--color-muted)' }}>
                  {p.desc}
                </p>

                <div className="mb-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={yearly ? 'y' : 'm'}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-end gap-1"
                    >
                      <span
                        className="text-3xl font-bold"
                        style={{ fontFamily: 'var(--font-display)', color: isHighlighted ? 'var(--color-primary)' : 'var(--color-dark)' }}
                      >
                        {p.name === 'Custom Package' ? 'From $' : '$'}
                        {yearly ? p.yearly.toLocaleString() : p.monthly.toLocaleString()}
                      </span>
                      <span className="text-xs mb-1" style={{ color: isHighlighted ? 'rgba(255,255,255,0.5)' : 'var(--color-muted)' }}>
                        {p.period}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="flex-1 flex flex-col gap-2.5 mb-7">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs leading-relaxed">
                      <Check
                        size={14}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: isHighlighted ? 'var(--color-primary)' : '#22c55e' }}
                      />
                      <span style={{ color: isHighlighted ? 'rgba(255,255,255,0.7)' : 'var(--color-muted)' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="text-center text-sm font-semibold py-3 px-5 rounded-full transition-all hover:scale-[1.02]"
                  style={{
                    background: isHighlighted ? 'var(--color-primary)' : 'var(--color-dark)',
                    color: isHighlighted ? 'var(--color-dark)' : '#fff',
                  }}
                >
                  Get Started
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
