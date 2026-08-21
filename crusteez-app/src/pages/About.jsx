import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import FaqSection from '../components/FaqSection'



export default function About() {
  return (
    <>
      {/* ===== ABOUT HERO ===== */}
      <section className="relative min-h-[60vh] md:min-h-[75vh] flex items-center justify-center overflow-hidden">
        {/* Background collage image */}
        <div className="absolute inset-0">
          <img
            src="/images/about hero image/Gemini_Generated_Image_1l8oqc1l8oqc1l8o.jpg"
            alt="Crusteez about"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-ink/80"></div>
        </div>

        {/* Content */}
        <div className="container-center relative z-10 text-center py-20 px-6">
          <AnimatedSection animation="anim-fade-up">
            <h1
              className="font-display font-black uppercase text-paper leading-[1.05] tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                textShadow: '0 4px 30px rgba(232, 77, 47, 0.3), 0 2px 8px rgba(0,0,0,0.5)',
              }}
            >
              Where Quality Meets
              <br />
              Convenience
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="anim-fade-up" className="mt-6">
            <p className="text-paper/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Crusteez is Pakistan's first quick-service café, redefining speed
              snacking with fresh, convenient, and high-quality food on the go.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== STORY SECTION ===== */}
      <section className="bg-ink text-paper py-20 md:py-28">
        <div className="container-center">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Left: title */}
            <AnimatedSection animation="anim-fade-left">
              <h2
                className="font-display font-black uppercase leading-[1.05] tracking-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                From the trunk of a car to Pakistan's first quick service café.
              </h2>
            </AnimatedSection>

            {/* Right: paragraphs */}
            <AnimatedSection animation="anim-fade-right">
              <div className="space-y-5 text-paper/75 text-base md:text-lg leading-relaxed text-left">
                <p>
                  What started as a humble experiment — selling fresh donuts from the back of a car in Islamabad — quickly grew into something much bigger. Crusteez was born from a simple belief: people in Pakistan deserve quick-service food that is actually fresh, made with real ingredients, and served with a smile.
                </p>
                <p>
                  Today, Crusteez is Pakistan's first dedicated quick-service café, serving thousands of happy customers across multiple locations. From our signature donuts to our loaded sandwiches, every item is crafted in small batches to ensure maximum freshness. We're not just fast — we're fresh, flavorful, and always evolving.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>



      {/* ===== LOCATIONS ===== */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-center">
          {/* Header row: title left, dropdown + arrows right */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
            <AnimatedSection animation="anim-fade-left">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink uppercase tracking-tight max-w-lg">
                Your Pit Stops for Speed Snacking
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="anim-fade-right" className="flex items-center gap-3">
              <select className="font-display text-sm font-semibold px-5 py-2.5 rounded-full border-2 border-ink/15 bg-white text-ink cursor-pointer focus:outline-none focus:border-tangerine appearance-none pr-10">
                <option>F-10 Branch</option>
                <option>F-8 Branch</option>
                <option>Blue Area Branch</option>
                <option>G-9 Branch</option>
              </select>
              <button className="w-10 h-10 rounded-full border-2 border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all duration-300 cursor-pointer bg-transparent" aria-label="Previous branch">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all duration-300 cursor-pointer bg-transparent" aria-label="Next branch">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </AnimatedSection>
          </div>

          {/* Two columns: details left, map right */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-12">
            {/* Left: branch details */}
            <AnimatedSection animation="anim-fade-left">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-pine uppercase mb-1">Branch Name</p>
                  <p className="font-display font-bold text-xl text-ink">Crusteez F-10</p>
                </div>
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-pine uppercase mb-1">Address</p>
                  <p className="text-ink/70">Shop 12, Main Markaz, F-10/3, Islamabad</p>
                </div>
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-pine uppercase mb-1">Email</p>
                  <p className="text-ink/70">f10@crusteez.pk</p>
                </div>
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-pine uppercase mb-1">Phone</p>
                  <p className="text-ink/70">051-111-557-799</p>
                </div>
                <div className="pt-2">
                  <a href="https://www.google.com/maps/search/F-10+Markaz+Islamabad" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-display font-bold text-tangerine hover:text-gold text-base transition-colors no-underline group">
                    OPEN IN MAPS
                    <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Right: Google Map */}
            <AnimatedSection animation="anim-fade-right">
              <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-ink/5 h-[300px] md:h-[380px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13655.5!2d73.0!3d33.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf5c7e5c5c5d%3A0x1234567890abcdef!2sIslamabad!5e0!3m2!1sen!2spk!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Crusteez location"
                ></iframe>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <FaqSection />


    </>
  )
}
