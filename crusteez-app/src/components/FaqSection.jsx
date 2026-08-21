import { useState } from 'react'
import AnimatedSection from './AnimatedSection'

const faqs = [
  {
    question: 'What makes Crusteez different from other cafes?',
    answer: "Crusteez is Pakistan's first dedicated quick-service café focused on speed snacking. We bake and prep daily in small batches, so everything you get is always fresh — never stockpiled or reheated. Our menu is designed for people who want quality food fast.",
  },
  {
    question: 'Are your donuts made fresh every day?',
    answer: 'Yes, absolutely. Every donut on our menu is baked fresh daily in small batches. We never freeze or reheat our products. Our kitchen teams start early each morning to ensure maximum freshness across all branches.',
  },
  {
    question: 'Can I place a bulk or corporate order?',
    answer: 'Of course! We offer custom snack boxes for offices, events, weddings, and corporate gatherings. Simply visit our Catering & Events page or call us at 051-111-557-799 to discuss your requirements. We offer volume discounts for large orders.',
  },
  {
    question: 'Do you offer delivery?',
    answer: 'Yes, we partner with major delivery platforms in Islamabad and Rawalpindi. You can also order directly through our website for pick-up or delivery. Our speed snacking promise means your order is packed and dispatched as quickly as possible.',
  },
  {
    question: 'What are your operating hours?',
    answer: 'Most Crusteez branches are open from 10:00 AM to 11:00 PM, seven days a week. Hours may vary slightly by location. Check our Google Maps listing or call your nearest branch for exact timings.',
  },
  {
    question: 'Do you have a loyalty program?',
    answer: "Yes! Our loyalty program rewards you every time you visit. Earn points with every purchase and redeem them for free donuts, sandwiches, and exclusive seasonal items. Sign up at any branch or through our app to start earning today.",
  },
]

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function FaqItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-paper/10">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer bg-transparent"
      >
        <span className={`font-display font-bold text-base md:text-lg transition-colors duration-300 ${isOpen ? 'text-tangerine' : 'text-paper'}`}>
          {question}
        </span>
        <span className={`flex-shrink-0 transition-all duration-300 ${isOpen ? 'text-tangerine rotate-0' : 'text-paper/40'}`}>
          {isOpen ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: isOpen ? '300px' : '0' }}
      >
        <p className="text-paper/60 text-sm md:text-base leading-relaxed pb-5 pr-8">
          {answer}
        </p>
      </div>
    </div>
  )
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section className="bg-ink text-paper py-20 md:py-28">
      <div className="container-center">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left: title */}
          <AnimatedSection animation="anim-fade-left">
            <h2
              className="font-display font-black uppercase text-tangerine leading-[1.05] tracking-tight md:sticky md:top-32"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              Your Questions,
              <br />
              Answered!
            </h2>
          </AnimatedSection>

          {/* Right: accordion */}
          <AnimatedSection animation="anim-fade-right">
            <div>
              {faqs.map((faq, i) => (
                <FaqItem
                  key={i}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === i}
                  onToggle={() => toggle(i)}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
