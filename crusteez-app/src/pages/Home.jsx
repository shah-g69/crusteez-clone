import { Link } from 'react-router-dom'

import AnimatedSection from '../components/AnimatedSection'
import AboutSection from '../components/AboutSection'
import FeaturedProducts from '../components/FeaturedProducts'
import ReviewCarousel from '../components/ReviewCarousel'



export default function Home() {


  return (
    <>
      {/* HERO */}
      <section className="relative bg-ink min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute top-0 right-0 bottom-0 w-full md:w-[55%] lg:w-[58%]">
          <img
            src="/images/hero image/Gemini_Generated_Image_21m9gh21m9gh21m9.jpg"
            alt="Crusteez snacks"
            className="w-full h-full object-cover"
          />
          <svg
            className="hero-zigzag absolute top-0 left-0 h-full"
            viewBox="0 0 70 1000"
            preserveAspectRatio="none"
            fill="#1A1410"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {[0,50,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,850,900,950].map((y) => (
              <polygon key={y} points={`0,${y} 0,${y + 50} 70,${y + 25}`} />
            ))}
          </svg>
        </div>
        <div className="container-center relative z-10 w-full">
          <AnimatedSection animation="anim-fade-left" className="text-left py-12 max-w-xl">
            <h1
              className="font-display font-black uppercase text-paper leading-[0.9] tracking-tight"
              style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
            >
              Snacks at the<br />Speed of Life
            </h1>
            <p className="mt-6 text-paper/60 text-lg max-w-md leading-relaxed">
              Crusteez is all about quick service, with a focus on Speed
              Snacking that's fresh, accessible, and packed with flavor.
            </p>
            <Link
              to="/menu"
              className="mt-8 inline-flex items-center gap-2 font-display font-bold text-tangerine hover:text-gold text-lg transition-colors no-underline group"
            >
              ORDER NOW
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* SCROLLING MARQUEE */}
      <AnimatedSection animation="anim-fade-in">
        <section className="py-10 overflow-hidden border-y-2 border-ink/10 bg-paper">
          <div className="marquee">
            <div className="marquee-content font-display text-4xl md:text-5xl font-extrabold text-ink/80">
              <span>At Crusteez, snacking is effortless.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>Fresh, fast, and always satisfying.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>Whenever you're craving something delicious.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>Our grab-and-go menu is designed for speed and quality.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>At Crusteez, snacking is effortless.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>Fresh, fast, and always satisfying.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>Whenever you're craving something delicious.</span>
              <span className="text-tangerine mx-8">&bull;</span>
              <span>Our grab-and-go menu is designed for speed and quality.</span>
              <span className="text-tangerine mx-8">&bull;</span>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ABOUT */}
      <AboutSection />

      {/* FEATURED PRODUCTS CAROUSEL */}
      <FeaturedProducts />

      {/* CREATE YOUR OWN BOX */}
      <section className="bg-tangerine relative overflow-hidden">
        <div className="container-center py-16 md:py-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12 md:mb-20">
            <AnimatedSection animation="anim-fade-left">
              <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-black uppercase text-paper leading-[0.95] tracking-tight max-w-lg">
                Create Your<br />Own Box
              </h2>
            </AnimatedSection>
            <AnimatedSection animation="anim-fade-right" className="max-w-md md:text-right">
              <p className="text-paper/85 text-lg md:text-xl leading-relaxed">
                Pick what you love, and we'll pack it for pick-up or delivery in no time!
              </p>
              <Link
                to="/menu"
                className="mt-5 inline-flex items-center gap-2 font-display font-bold text-paper hover:text-ink text-lg transition-colors no-underline group"
              >
                SHOP ALL
                <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
              </Link>
            </AnimatedSection>
          </div>

          <AnimatedSection animation="anim-fade-up">
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-2xl">
                <div className="flex justify-center items-end gap-2 md:gap-6 -mb-4 relative z-20">
                  <div className="animate-bounce-slow" style={{ animationDelay: '0s' }}>
                    <img src="/images/dounats/bounty-dounat.png" alt="Donut" className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-lg -rotate-12 hover:rotate-0 transition-transform duration-300" />
                  </div>
                  <div className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>
                    <img src="/images/sandwich/club sandwich.png" alt="Sandwich" className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-lg hover:rotate-6 transition-transform duration-300" />
                  </div>
                  <div className="animate-bounce-slow" style={{ animationDelay: '0.4s' }}>
                    <img src="/images/dounats/cookie and cream.png" alt="Cookie donut" className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-lg rotate-6 hover:rotate-0 transition-transform duration-300" />
                  </div>
                  <div className="hidden sm:block animate-bounce-slow" style={{ animationDelay: '0.6s' }}>
                    <img src="/images/sandwich/butter chicken sandwich.png" alt="Sandwich" className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-lg -rotate-6 hover:rotate-0 transition-transform duration-300" />
                  </div>
                  <div className="hidden sm:block animate-bounce-slow" style={{ animationDelay: '0.8s' }}>
                    <img src="/images/dounats/strawberry-dounat.png" alt="Strawberry donut" className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-lg rotate-12 hover:rotate-0 transition-transform duration-300" />
                  </div>
                </div>

                <svg viewBox="0 0 800 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                  <path d="M160 90 L100 30 L200 30 Z" fill="#D4431B" />
                  <path d="M640 90 L700 30 L600 30 Z" fill="#D4431B" />
                  <path d="M160 90 L200 30 L400 50 L400 90 Z" fill="#E84D2F" />
                  <path d="M640 90 L600 30 L400 50 L400 90 Z" fill="#C93D1A" />
                  <rect x="140" y="90" width="520" height="170" rx="8" fill="#E84D2F" />
                  <rect x="140" y="90" width="520" height="170" rx="8" fill="url(#boxGrad)" />
                  <rect x="140" y="245" width="520" height="18" rx="4" fill="#C93D1A" />
                  <text x="400" y="185" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="36" fontWeight="900" fill="white" letterSpacing="3">CRUSTEEZ</text>
                  <path d="M200 210 L220 200 L240 210 L260 200 L280 210 L300 200 L320 210 L340 200 L360 210 L380 200 L400 210 L420 200 L440 210 L460 200 L480 210 L500 200 L520 210 L540 200 L560 210 L580 200 L600 210" stroke="white" strokeWidth="2.5" fill="none" opacity="0.6" />
                  <defs>
                    <linearGradient id="boxGrad" x1="140" y1="90" x2="140" y2="260" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="white" stopOpacity="0.1" />
                      <stop offset="1" stopColor="black" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <ReviewCarousel />
    </>
  )
}
