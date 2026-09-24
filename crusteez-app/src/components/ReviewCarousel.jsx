import { useState } from 'react'

const reviews = [
  { name: 'Essa Imarana', text: 'If you are a Donut lover Crusteez is a must visit for you. We tried a bunch of different flavors and honestly, each one was better than the last. The impressive part for me is the quality of the donuts paired with very reasonable prices.' },
  { name: 'Muhammad Raza', text: "Best donuts I've come across in Isloo/Pindi. Love their classic donuts which are also cheap compared to other places. The special flavors are nice. I love that they keep experimenting and hitting us with new types of donuts." },
  { name: 'Muhammad Bilal', text: "Best donuts. Really kind staff. The only very slight problem is parking, as the outlet is inside the station and you have to park a little out, but it's nothing that is bothersome." },
  { name: 'Muhammad Bilal Choudhry', text: 'Best donut in city. Fresh & delicious. I heard about them in Canada. So I came & visit them. No doubt best taste. Try their chocolate donuts.' },
  { name: 'Mohiuddin Khan', text: 'Their donuts are fresh, soft and tastes out of this world. Much better than Dunkin Donuts. There are alot of flavors to choose from. The staff is very nice and helpful.' },
  { name: 'Seher Mohsin', text: 'Very interesting flavors that are not too sweet. I love the sticky toffee donut! They should serve chai because that would be the right touch with these donuts!' },
]

function PeaceIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-paper/40">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="12" y1="12" x2="4.93" y2="19.07" />
    </svg>
  )
}

function ZigzagDivider() {
  return (
    <svg width="200" height="12" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto my-6">
      <path
        d="M0 6 L10 2 L20 6 L30 2 L40 6 L50 2 L60 6 L70 2 L80 6 L90 2 L100 6 L110 2 L120 6 L130 2 L140 6 L150 2 L160 6 L170 2 L180 6 L190 2 L200 6"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
      />
    </svg>
  )
}

export default function ReviewCarousel() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1))

  const review = reviews[current]

  return (
    <section className="bg-[#2A2A2A] relative py-20 md:py-28 overflow-hidden">
      {/* Left arrow */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center text-paper/60 hover:text-paper hover:border-paper/50 transition-all duration-300 cursor-pointer bg-transparent z-20"
        aria-label="Previous review"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center text-paper/60 hover:text-paper hover:border-paper/50 transition-all duration-300 cursor-pointer bg-transparent z-20"
        aria-label="Next review"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Content */}
      <div className="container-center text-center px-16 md:px-24">
        {/* Peace sign icon */}
        <div className="flex justify-center mb-6">
          <PeaceIcon />
        </div>

        {/* Review text */}
        <div className="max-w-2xl mx-auto min-h-[120px] flex items-center justify-center">
          <p
            key={current}
            className="text-paper/70 text-lg md:text-xl leading-relaxed font-body animate-review-fade"
          >
            "{review.text}"
          </p>
        </div>

        {/* Zigzag divider */}
        <ZigzagDivider />

        {/* Reviewer name + link */}
        <div className="animate-review-fade">
          <p className="font-display font-bold text-paper text-lg">{review.name}</p>
          <a
            href="https://www.google.com/search?q=Crusteez+Islamabad+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 font-display text-sm text-tangerine hover:text-gold transition-colors no-underline"
          >
            Read Google Review
          </a>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'bg-tangerine w-6' : 'bg-paper/20 w-2'
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
