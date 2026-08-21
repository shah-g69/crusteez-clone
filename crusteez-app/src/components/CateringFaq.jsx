import { useState } from 'react'
import AnimatedSection from './AnimatedSection'

const faqs = [
  {
    question: 'Do you offer bulk discounts for large event orders?',
    answer: "Yes, absolutely! We offer competitive bulk pricing for large orders. The more you order, the more you save. Contact us with your event details and we'll put together a custom quote with the best possible rates for your budget.",
  },
  {
    question: 'How far in advance should I place an event order?',
    answer: "We recommend placing your order at least 5-7 days in advance for standard events, and 2-3 weeks for larger gatherings like weddings or corporate functions. This gives us enough time to prepare everything fresh and ensure timely delivery.",
  },
  {
    question: 'Can I customize the donuts for my event (flavors, colors, packaging)?',
    answer: "Of course! We offer full customization for event orders. You can choose from our existing flavors or work with our team to create something unique. We also offer custom colors, toppings, and themed packaging to match your event's aesthetic.",
  },
  {
    question: 'Do you offer special packaging or labeling for events like weddings or corporate functions?',
    answer: "Yes, we do! We provide premium custom packaging with personalized labels, ribbons, and boxes for weddings, engagements, and corporate events. Just let us know your theme and we'll make sure the presentation matches your vision perfectly.",
  },
  {
    question: 'What is the minimum order quantity for catering?',
    answer: "Our minimum catering order is 20 items. This can be a mix of donuts, sandwiches, or any combination from our menu. For orders under 20 items, you can simply place a regular bulk order through our menu page.",
  },
  {
    question: 'Do you handle delivery and setup at the venue?',
    answer: "We offer delivery to all major areas in Islamabad and Rawalpindi. For larger events, we can also provide on-site setup and staffing to ensure everything is served fresh and beautifully presented. Setup fees may apply depending on the scale of your event.",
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
        <span className={`font-display font-bold text-sm md:text-base transition-colors duration-300 ${isOpen ? 'text-tangerine' : 'text-paper'}`}>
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
        <p className="text-paper/60 text-sm leading-relaxed pb-5 pr-8">
          {answer}
        </p>
      </div>
    </div>
  )
}

export default function CateringFaq() {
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
