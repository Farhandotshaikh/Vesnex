import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  // { label: 'Pricing', href: '#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-3 flex items-center"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        <div
          className="w-full max-w-7xl mx-auto flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300"
          style={{
            background: scrolled ? 'rgba(247,246,242,0.95)' : 'rgba(247,246,242,0.80)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.08)' : 'none',
          }}
        >
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2">
            <img
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
              src="/assets/img/logo.jpeg"
              alt="Vesnex Logo"
            />
            <span className="font-semibold text-base" style={{ fontFamily: 'var(--font-display)' }}>
              Vesnex
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium link-underline transition-colors"
                style={{ color: 'var(--color-muted)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200"
              style={{
                background: 'var(--color-dark)',
                color: '#fff',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#222'; e.currentTarget.style.transform = 'scale(1.03)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-dark)'; e.currentTarget.style.transform = 'scale(1)' }}
            >
              Get in Touch
            </a>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-full"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: 'var(--color-surface)' }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl p-6 shadow-xl"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base font-medium py-1"
                  style={{ color: 'var(--color-text)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 text-center text-sm font-semibold px-5 py-3 rounded-full"
                style={{ background: 'var(--color-dark)', color: '#fff' }}
                onClick={() => setMobileOpen(false)}
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
