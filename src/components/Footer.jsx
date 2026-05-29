import { Linkedin, Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Portfolio', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'About', href: '#about' },
]

const socials = [
  { icon: Linkedin, href: 'https://linkedin.com' },
  { icon: Facebook, href: 'https://facebook.com' },
  { icon: Twitter, href: 'https://twitter.com' },
  { icon: Instagram, href: 'https://instagram.com' },
  { icon: Youtube, href: 'https://youtube.com' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-dark)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="max-w-6xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                style={{ background: 'var(--color-primary)', color: 'var(--color-dark)' }}
              >
                A
              </div>
              <span className="font-semibold text-lg text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Agencie.co
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
              The next big thing starts here—drop us a line and let's get creating!
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-primary)'; e.currentTarget.style.color = '#0E0E0E' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-5">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors link-underline"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-5">Contact</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                <Phone size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span>(217) 555-0134</span>
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                <Mail size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span>hello@agencie.co</span>
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span>123 Main Street, Suite 200, Austin, TX 78701</span>
              </li>
              <li className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Mon–Sat: 9:00am – 8:30pm<br />Sun: Closed
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Agencie.co — All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-xs transition-colors" style={{ color: 'rgba(255,255,255,0.3)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>
              Privacy Policy
            </a>
            <a href="#" className="text-xs transition-colors" style={{ color: 'rgba(255,255,255,0.3)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
