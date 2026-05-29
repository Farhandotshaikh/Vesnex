import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Star, ArrowRight } from 'lucide-react'

function CountUp({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

const stats = [
  { value: 250, suffix: '+', label: 'Projects Delivered', desc: 'Successfully completed projects and counting!' },
  { value: 70, suffix: '%', label: 'Business Growth', desc: 'Avg. revenue growth in the first year.' },
  { value: 500, suffix: '+', label: 'Happy Clients', desc: 'Satisfied clients who trust us daily.' },
]

export default function Hero() {
  const [showreel, setShowreel] = useState(false)

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 px-5 overflow-hidden"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Soft BG blob */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full opacity-60 blur-xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #b49cf3 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Badge */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-2 mb-8"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="#F5FF4B" color="#F5FF4B" />
            ))}
          </div>
          <span className="text-sm font-medium" style={{ color: 'var(--color-muted)' }}>
            Over 200+ Five Star Reviews
          </span>
        </motion.div> */}

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight mb-8 max-w-4xl"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
        >
          Big ideas, smart strategies, and endless creativity to supercharge{' '}
          <span style={{ color: 'var(--color-primary)' }}>⚡ </span>
          your brand!
        </motion.h1>

        {/* Sub + CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center gap-6 mb-16"
        >
          <p
            className="text-base md:text-lg max-w-lg leading-relaxed"
            style={{ color: 'var(--color-muted)' }}
          >
            Your go-to agency for designs that inspire and strategies that deliver. We turn ideas into lasting impressions.
          </p>
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
              style={{ background: 'var(--color-dark)', color: '#fff' }}
            >
              Start a Project
              <ArrowRight size={16} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
              style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
            >
              Our Services
            </a>
          </div>
        </motion.div>

        {/* Hero Media + Stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main video card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 relative rounded-3xl overflow-hidden max-w-full"
            style={{ aspectRatio: '16/9', minHeight: '320px' }}
          >
            <video
              src="/assets/videos/agency-hero-v.mp4"
              alt="Agency showreel"
              className="absolute inset-0 w-full h-full object-cover opacity-100"
              autoPlay
              muted
              loop
            />
            <div className="absolute inset-0 flex flex-col justify-between p-8">
              <div
                className="self-start text-xs font-medium px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(8px)' }}
              >
                People first, profits second — that's our mantra.
              </div>
              {/* <button
                onClick={() => setShowreel(true)}
                className="play-btn self-end group"
              >
                <Play size={22} fill="#0E0E0E" color="#0E0E0E" />
              </button> */}
            </div>
          </motion.div>

          {/* Stats column */}
          <div className="flex flex-col gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 rounded-3xl p-6 flex flex-col justify-between hover-lift"
                style={{
                  background: i === 1 ? 'var(--color-primary)' : 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  className="text-4xl font-light mb-2"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
                >
                  <CountUp target={s.value} suffix={s.suffix} />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-1" style={{ color: 'var(--color-dark)' }}>
                    {s.label}
                  </div>
                  <div className="text-xs leading-relaxed" style={{ color: 'rgba(0,0,0,0.5)' }}>
                    {s.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-8 text-center text-sm"
          style={{ color: 'var(--color-muted)' }}
        >
          Building brands, boosting businesses, and redefining possibilities. Let's grow your brand together.
        </motion.p>
      </div>

      {/* Showreel Modal */}
      {showreel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
          onClick={() => setShowreel(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="w-full max-w-4xl rounded-3xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://www.youtube.com/embed/Ly1auHs_ofo?autoplay=1&rel=0&modestbranding=1"
              className="w-full"
              style={{ aspectRatio: '16/9' }}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
