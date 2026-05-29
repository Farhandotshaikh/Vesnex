import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What services do you offer?',
    a: "We're a one-stop-shop for all things digital! From crafting stunning websites to skyrocketing your SEO rankings, managing your social media, and building unforgettable brands, we do it all. Oh, and we promise we don't bite.",
  },
  {
    q: 'How long does it take to design a website?',
    a: "Think of us as your digital chefs—we cook up greatness without rushing the recipe. Typically, it takes 4–6 weeks, depending on your needs. But don't worry, we keep you in the loop every step of the way!",
  },
  {
    q: 'Do you work with small businesses or just big brands?',
    a: "Size doesn't matter! Whether you're a budding startup or an industry giant, we're here to make your vision a reality. Big dreams? Small budget? Let's chat!",
  },
  {
    q: 'Can I customize the packages you offer?',
    a: "Absolutely! Think of our packages as a base pizza—you can add or swap toppings (services) to create your perfect slice of digital success.",
  },
  {
    q: 'How do you measure the success of a marketing campaign?',
    a: "Numbers don't lie, and neither do we! We track everything from website traffic to social media engagement and conversions. You'll get regular reports, so you're always in the know.",
  },
  {
    q: "What if I don't like the designs or strategies?",
    a: "Honesty hour—we want you to love what we create. If you're not thrilled, we'll go back to the drawing board and tweak until it's perfect. Your happiness is our success.",
  },
  {
    q: 'How do I get started?',
    a: "It's easy! Just click that shiny 'Contact Us' button, shoot us a message, or give us a call. We'll grab coffee (virtually or in-person) and start brainstorming magic together.",
  },
  {
    q: 'Do you provide support after launching my website or campaign?',
    a: "Of course! We don't just wave goodbye after launch. We offer website maintenance, performance tracking, and ongoing support to ensure your success continues.",
  },
  {
    q: 'What makes your agency different from the rest?',
    a: "We're not just a team—we're your partners in success. We combine creativity, strategy, and a sprinkle of fun to make your brand unforgettable. Plus, we love building relationships that last.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-24 px-5" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-pill mx-auto w-fit">FAQ</div>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight mb-4"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-dark)' }}
          >
            FAQ It Up! Your curiosity meets our expertise.
          </h2>
          <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
            We've gathered all the important info right here. Find the answers you need.
          </p>
        </motion.div>

        <div className="flex flex-col">
          {faqs.map((f, i) => (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="faq-item"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left gap-4"
              >
                <span className="font-medium text-base" style={{ color: 'var(--color-dark)' }}>
                  {f.q}
                </span>
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: open === i ? 'var(--color-dark)' : 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    color: open === i ? '#fff' : 'var(--color-dark)',
                  }}
                >
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm leading-relaxed pb-5" style={{ color: 'var(--color-muted)' }}>
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
