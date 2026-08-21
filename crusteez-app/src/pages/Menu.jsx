import { useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'

const donuts = [
  { name: 'Bounty Donut', price: 'PKR 290', img: '/images/dounats/bounty-dounat.png' },
  { name: 'Cookies and Cream', price: 'PKR 290', img: '/images/dounats/cookie and cream.png' },
  { name: 'Plain Chocolate', price: 'PKR 290', img: '/images/dounats/plain-chocolate.png' },
  { name: 'Plain Donut', price: 'PKR 250', img: '/images/dounats/plain-dounat.png' },
  { name: 'Strawberry Donut', price: 'PKR 290', img: '/images/dounats/strawberry-dounat.png' },
  { name: 'Blueberry Cream Cheese', price: 'PKR 350', img: '/images/dounats/blueberry cream cheese.png' },
  { name: 'Salted Caramel', price: 'PKR 350', img: '/images/dounats/salted caramel.png' },
  { name: 'Rabri Donut', price: 'PKR 350', img: '/images/dounats/rabri dounat.png' },
]

const sandwiches = [
  { name: 'Butter Chicken Sandwich', price: 'PKR 495', img: '/images/sandwich/butter chicken sandwich.png' },
  { name: 'Club Sandwich', price: 'PKR 450', img: '/images/sandwich/club sandwich.png' },
  { name: 'Malai Chicken Sandwich', price: 'PKR 450', img: '/images/sandwich/malai chiicken snadwich.png' },
]

export default function Menu() {
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    setCart((prev) => [...prev, item.name])
  }

  return (
    <>
      {/* MENU HERO */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero image/Gemini_Generated_Image_21m9gh21m9gh21m9.jpg"
            alt="Crusteez menu"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/75"></div>
        </div>
        <div className="container-center relative z-10 text-center py-20">
          <AnimatedSection animation="anim-fade-up">
            <h1
              className="font-display font-black uppercase text-paper leading-none tracking-tight"
              style={{ fontSize: 'clamp(4rem, 10vw, 8rem)' }}
            >
              Menu
            </h1>
          </AnimatedSection>
          <AnimatedSection animation="anim-fade-up" className="mt-4">
            <p className="text-paper/70 text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
              Everything below is made fresh and ready fast. Filter by category to find your order.
            </p>
          </AnimatedSection>

          {/* Floating cart count */}
          {cart.length > 0 && (
            <div className="fixed bottom-6 right-6 z-50 bg-tangerine text-paper font-display font-bold px-6 py-3 rounded-full shadow-2xl flex items-center gap-2">
              <span className="text-lg">🛒</span>
              {cart.length} item{cart.length > 1 ? 's' : ''}
            </div>
          )}
        </div>
      </section>

      {/* ===== OUR DONUTS ===== */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-center">
          <AnimatedSection animation="anim-fade-up" className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink uppercase">
              Our Donuts
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {donuts.map((item, i) => (
              <AnimatedSection key={item.name} animation="anim-fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="group">
                  {/* Floating donut image */}
                  <div className="flex justify-center mb-4">
                    <div className="w-[160px] h-[160px] md:w-[200px] md:h-[200px] group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 drop-shadow-xl">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* White card */}
                  <div className="bg-white rounded-2xl shadow-md py-5 px-4 text-center hover:shadow-xl transition-shadow duration-300">
                    <h3 className="font-display font-extrabold text-tangerine text-base md:text-lg uppercase leading-tight">
                      {item.name}
                    </h3>
                    <p className="font-mono font-bold text-ink text-base mt-1.5">
                      {item.price}
                    </p>
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-3 font-display font-bold text-xs bg-ink text-paper px-5 py-2 rounded-full hover:bg-tangerine transition-all duration-300 cursor-pointer"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SANDWICHES MARQUEE ===== */}
      <section className="bg-ink py-5 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content font-display text-2xl md:text-3xl font-extrabold text-paper/90">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-3 mx-6">
                <span className="text-2xl"></span>
                SANDWICHES
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OUR SANDWICHES ===== */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-center">
          <AnimatedSection animation="anim-fade-up" className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink uppercase">
              Our Sandwiches
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {sandwiches.map((item, i) => (
              <AnimatedSection key={item.name} animation="anim-fade-up" style={{ transitionDelay: `${i * 0.12}s` }}>
                <div className="group">
                  {/* Floating sandwich image */}
                  <div className="flex justify-center mb-4">
                    <div className="w-[200px] h-[160px] md:w-[280px] md:h-[200px] group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 drop-shadow-xl">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* White card */}
                  <div className="bg-white rounded-2xl shadow-md py-5 px-4 text-center hover:shadow-xl transition-shadow duration-300">
                    <h3 className="font-display font-extrabold text-tangerine text-base md:text-lg uppercase leading-tight">
                      {item.name}
                    </h3>
                    <p className="font-mono font-bold text-ink text-base mt-1.5">
                      {item.price}
                    </p>
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-3 font-display font-bold text-xs bg-ink text-paper px-5 py-2 rounded-full hover:bg-tangerine transition-all duration-300 cursor-pointer"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CATERING CTA */}
      <div className="bg-paper pb-16 text-center">
        <Link to="/catering" className="inline-block font-display font-bold text-sm bg-dark text-paper px-8 py-3 rounded-full hover:bg-tangerine transition-all duration-300 no-underline shadow-md">
          CATERING & EVENTS
        </Link>
      </div>
    </>
  )
}
