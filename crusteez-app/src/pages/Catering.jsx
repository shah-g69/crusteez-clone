import { useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import CateringFaq from '../components/CateringFaq'



export default function Catering() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <>
      {/* ===== CATERING HERO ===== */}
      <section className="bg-tangerine relative min-h-[85vh] md:min-h-[90vh] flex flex-col overflow-hidden">
        {/* Text content — top left */}
        <div className="container-center pt-20 md:pt-28 pb-8 relative z-10">
          <AnimatedSection animation="anim-fade-left" className="max-w-2xl">
            <h1
              className="font-display font-black uppercase text-paper leading-[1.05] tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Got an event?{' '}<br />
              We've got the snacks.
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="anim-fade-left" className="mt-6 max-w-xl">
            <p className="text-paper/80 text-base md:text-lg leading-relaxed">
              From business lunches to birthday bashes, Crusteez delivers snacks that'll keep the energy high and your guests satisfied.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="anim-fade-left" className="mt-8">
            <a
              href="#catering-options"
              className="inline-flex items-center gap-2 font-display font-bold text-paper hover:text-ink text-lg transition-colors no-underline group"
            >
              LET'S MAKE IT HAPPEN
              <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
            </a>
          </AnimatedSection>
        </div>

        {/* Donut image — directly on tangerine bg, full width bottom */}
        <div className="relative z-10 mt-auto">
          <img
            src="/images/catering and event/catering an devent.jpeg"
            alt="Crusteez catering donuts"
            className="w-full h-auto object-cover mix-blend-multiply"
          />
        </div>
      </section>

      {/* ===== EVENT TYPES MARQUEE ===== */}
      <section className="bg-ink py-5 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content font-display text-2xl md:text-3xl font-black text-paper/50 tracking-tight">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-4 mx-4">
                NETWORKING EVENTS
                <span className="text-xl opacity-40">☕</span>
                WEDDINGS
                <span className="text-xl opacity-40">☕</span>
                ENGAGEMENTS
                <span className="text-xl opacity-40">☕</span>
                CHARITY EVENTS
                <span className="text-xl opacity-40">☕</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVENT DESCRIPTION ===== */}
      <section className="relative bg-paper">
        {/* Curved bottom border into dark */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
            <path d="M0 80 L0 40 Q720 100 1440 40 L1440 80 Z" fill="#1A1410" />
          </svg>
        </div>

        <div className="container-center text-center pt-16 md:pt-20 pb-24 md:pb-32 relative z-10">
          <AnimatedSection animation="anim-fade-up">
            {/* Circus tent icon */}
            <div className="flex justify-center mb-6">
              <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 4 L20 32 H44 Z" fill="#E84D2F" />
                <path d="M32 4 L26 32 H44 Z" fill="#C93D1A" />
                <path d="M16 32 H48 V36 H16 Z" fill="#E84D2F" />
                <path d="M20 36 Q32 52 44 36" fill="#E84D2F" />
                <line x1="32" y1="4" x2="32" y2="0" stroke="#FFC93C" strokeWidth="2" />
                <circle cx="32" cy="0" r="2" fill="#FFC93C" />
              </svg>
            </div>

            <p className="text-tangerine text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-body">
              Handling a big event? Got a vision or need help figuring it out? No worries, we're here for you. Let us know what you need, and we'll bring it to life, whether it's a simple snack tray or something more custom. You focus on what matters, and we'll take care of the rest.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== 4-STEP PROCESS ===== */}
      <section className="bg-ink text-paper py-20 md:py-28">
        <div className="container-center">
          <AnimatedSection animation="anim-fade-up" className="text-center mb-16">
            <h2
              className="font-display font-black uppercase text-tangerine leading-[1.1] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Get your event snacks ready<br className="hidden md:block" /> in 4 quick steps
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-10 md:gap-12">
            {/* Step 1 */}
            <AnimatedSection animation="anim-fade-left">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E84D2F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-bold text-paper text-lg mb-1">LET'S KICK THINGS OFF!</p>
                  <p className="text-paper/50 text-sm leading-relaxed">Fill out the form with your event details — date, location, order size, and any special requests.</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Step 2 */}
            <AnimatedSection animation="anim-fade-right">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E84D2F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-bold text-paper text-lg mb-1">SIT TIGHT, WE'LL BE IN TOUCH</p>
                  <p className="text-paper/50 text-sm leading-relaxed">Our team reviews your request and gets back to you in 24-48 hours to confirm the details and pricing.</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Step 3 */}
            <AnimatedSection animation="anim-fade-left">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E84D2F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-bold text-paper text-lg mb-1">ALL SET! TIME TO PREP</p>
                  <p className="text-paper/50 text-sm leading-relaxed">Once everything's good to go, we finalize your order, handle the prep, and schedule delivery or pickup.</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Step 4 */}
            <AnimatedSection animation="anim-fade-right">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E84D2F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-bold text-paper text-lg mb-1">EVENT DAY, CRUSTEEZ WAY</p>
                  <p className="text-paper/50 text-sm leading-relaxed">Relax, enjoy the event, and let us serve up the flavors that'll keep everyone talking.</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== EVENT INQUIRY FORM ===== */}
      <section className="bg-paper py-20 md:py-28 relative overflow-hidden">
        {/* Floating polaroid images */}
        <div className="absolute top-8 left-4 md:left-12 w-[80px] h-[80px] md:w-[110px] md:h-[110px] bg-white rounded-lg shadow-lg p-1.5 -rotate-12 z-10">
          <img src="/images/dounats/bounty-dounat.png" alt="Donut" className="w-full h-full object-contain rounded" />
        </div>
        <div className="absolute top-12 right-4 md:right-16 w-[70px] h-[70px] md:w-[100px] md:h-[100px] bg-white rounded-lg shadow-lg p-1.5 rotate-6 z-10">
          <img src="/images/dounats/strawberry-dounat.png" alt="Donut" className="w-full h-full object-contain rounded" />
        </div>
        <div className="absolute bottom-12 left-6 md:left-20 w-[75px] h-[75px] md:w-[105px] md:h-[105px] bg-white rounded-lg shadow-lg p-1.5 rotate-3 z-10">
          <img src="/images/sandwich/club sandwich.png" alt="Sandwich" className="w-full h-full object-contain rounded" />
        </div>

        <div className="container-center relative z-20">
          <AnimatedSection animation="anim-fade-up" className="text-center mb-12">
            <h2
              className="font-display font-black uppercase text-ink leading-[1.1] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              Let's get the ball rolling!
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="anim-fade-up">
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-5">
              {/* Row 1: Name + Email */}
              <div className="grid md:grid-cols-2 gap-5">
                <input type="text" placeholder="Name" className="w-full px-5 py-3.5 rounded-full border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm transition-colors" />
                <input type="email" placeholder="Email" className="w-full px-5 py-3.5 rounded-full border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm transition-colors" />
              </div>

              {/* Row 2: Phone + Budget */}
              <div className="grid md:grid-cols-2 gap-5">
                <input type="tel" placeholder="Phone Number" className="w-full px-5 py-3.5 rounded-full border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm transition-colors" />
                <input type="text" placeholder="Budget (PKR)" className="w-full px-5 py-3.5 rounded-full border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm transition-colors" />
              </div>

              {/* Row 3: Event Date + Number of People */}
              <div className="grid md:grid-cols-2 gap-5">
                <input type="date" placeholder="Event Date" className="w-full px-5 py-3.5 rounded-full border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm transition-colors" />
                <input type="number" placeholder="Number of People" className="w-full px-5 py-3.5 rounded-full border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm transition-colors" />
              </div>

              {/* Textarea */}
              <textarea
                rows="5"
                placeholder="Please provide details about your event, any preference of menu items you want to highlight. Add as much detail as you can, so we can get back to you as soon as possible."
                className="w-full px-5 py-4 rounded-3xl border-2 border-ink/15 bg-white text-ink placeholder:text-ink/30 focus:outline-none focus:border-tangerine font-body text-sm leading-relaxed resize-none transition-colors"
              ></textarea>

              {/* Submit */}
              <div className="text-center pt-2">
                {submitted ? (
                  <p className="font-display font-bold text-pine text-lg">Thank you! We'll be in touch soon.</p>
                ) : (
                  <button type="submit" className="font-display font-bold text-sm bg-tangerine text-paper px-10 py-3.5 rounded-full hover:bg-ink transition-all duration-300 cursor-pointer">
                    SUBMIT INQUIRY
                  </button>
                )}
              </div>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== CATERING FAQ ===== */}
      <CateringFaq />
    </>
  )
}
