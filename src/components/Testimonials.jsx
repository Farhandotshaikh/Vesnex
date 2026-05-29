import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "Working with this team felt like having a secret weapon. They took our scattered ideas and turned them into a website that screams 'wow!' Our customers can't stop raving about it!",
    name: 'Tobias Green',
    title: 'Founder, GreenSpark Innovations',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  },
  {
    quote: "Finally, an agency that speaks our language! They understood our vision better than we did and brought it to life in a way that exceeded expectations. 10/10 would recommend!",
    name: 'Silas Leighton',
    title: 'Managing Director, VentureVista',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80',
  },
  {
    quote: "I came in with high hopes, and they absolutely blew me away. From strategy to execution, every detail was on point. I'm telling everyone I know—hire them!",
    name: 'Orion Vance',
    title: 'CEO, Lunar Lux Co.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
  {
    quote: "Our brand went from a whisper to a roar. The team's creativity and expertise made all the difference. We're getting noticed like never before!",
    name: 'Callum Yates',
    title: 'Co-Founder, Driftwood Media',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    quote: "Our online presence went from zero to hero in no time. The team made the process so seamless, I almost forgot I was working on a big project!",
    name: 'Jasper Lowell',
    title: 'CEO, CopperLeaf Enterprises',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
  {
    quote: "They made us feel like their most important client. The attention to detail, quick responses, and innovative ideas were top-notch. We'll definitely be back for more!",
    name: 'Aria Whitmore',
    title: 'Brand Manager, Stellar Bloom Studio',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
  },
]

const miniCards = [
  { headline: 'Best decision we ever made!', img: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=300&q=80' },
  { headline: 'These folks get it...', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&q=80' },
  { headline: "They're like digital magicians!", img: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&q=80' },
  { headline: 'A total game-changer for us!', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=300&q=80' },
  { headline: "I can't stop recommending them!", img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&q=80' },
]

export default function Testimonials() {
  const [idx, setIdx] = useState(0)

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIdx((i) => (i + 1) % testimonials.length)

  return (
    <section id="reviews" className="py-24 px-5 overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <div className="section-pill">Client Stories</div>
            <h2
              className="text-5xl md:text-7xl font-light leading-none"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
            >
              Hear <em>stories</em>
              <br />
              straight from the
              <br />
              people we helped!
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: 'var(--color-dark)', color: '#fff' }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Mini preview cards */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {miniCards.map((c, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-36 rounded-2xl overflow-hidden"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <img src={c.img} alt={c.headline} className="w-full h-24 object-cover" />
              <div className="p-2">
                <p className="text-xs font-semibold leading-tight" style={{ color: 'var(--color-dark)' }}>{c.headline}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main testimonial card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl p-8 md:p-12"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <div className="flex items-start gap-4 mb-6">
              <Quote size={32} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-primary)" color="var(--color-primary)" />
                ))}
              </div>
            </div>
            <p
              className="text-xl md:text-2xl font-light leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
            >
              "{testimonials[idx].quote}"
            </p>
            <div className="flex items-center gap-4">
              <img
                src={testimonials[idx].img}
                alt={testimonials[idx].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold text-sm" style={{ color: 'var(--color-dark)' }}>
                  {testimonials[idx].name}
                </div>
                <div className="text-xs" style={{ color: 'var(--color-muted)' }}>
                  {testimonials[idx].title}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex gap-2 mt-5 justify-center">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === idx ? '24px' : '8px',
                height: '8px',
                background: i === idx ? 'var(--color-dark)' : 'var(--color-border)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
