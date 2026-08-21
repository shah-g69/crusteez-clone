import { useState } from 'react'
import { Link } from 'react-router-dom'

const products = [
  { name: 'Club Sandwich', price: 'PKR 390', img: '/images/sandwich/club sandwich.png' },
  { name: 'Butter Chicken Sandwich', price: 'PKR 390', img: '/images/sandwich/butter chicken sandwich.png' },
  { name: 'Plain Donut', price: 'PKR 250', img: '/images/dounats/plain-dounat.png' },
  { name: 'Bounty Donut', price: 'PKR 390', img: '/images/dounats/bounty-dounat.png' },
  { name: 'Salted Caramel', price: 'PKR 250', img: '/images/dounats/salted caramel.png' },
]

const VISIBLE = 3
const TOTAL = products.length

export default function FeaturedProducts() {
  const [start, setStart] = useState(0)

  const canGoLeft = start > 0
  const canGoRight = start < TOTAL - VISIBLE

  const goLeft = () => {
    if (canGoLeft) setStart((s) => s - 1)
  }

  const goRight = () => {
    if (canGoRight) setStart((s) => s + 1)
  }

  const visible = []
  for (let i = 0; i < VISIBLE; i++) {
    visible.push(products[(start + i) % TOTAL])
  }

  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="container-center">
        {/* Header row */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink uppercase tracking-tight">
            Featured Products
          </h2>
          <div className="flex gap-3">
            <button
              onClick={goLeft}
              disabled={!canGoLeft}
              className="w-12 h-12 rounded-full border-2 border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-ink cursor-pointer bg-transparent"
              aria-label="Previous products"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={goRight}
              disabled={!canGoRight}
              className="w-12 h-12 rounded-full border-2 border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-ink cursor-pointer bg-transparent"
              aria-label="Next products"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {visible.map((product, i) => (
              <div
                key={`${start}-${i}`}
                className="product-card-appear pt-12"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Card — no border-radius, no overflow hidden */}
                <div className="relative bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 group">

                  {/* Product image — breaks out above the card top edge */}
                  <div className="absolute left-1/2 -translate-x-1/2 -top-16 w-[140px] h-[140px] md:w-[170px] md:h-[170px] group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl z-10">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Short blue top block — ~35% of card */}
                  <div className="relative bg-[#D6EEF8] h-[90px] md:h-[110px]"></div>

                  {/* White bottom — title and price */}
                  <div className="bg-white pt-10 pb-6 px-5 text-center">
                    <h3 className="font-display font-extrabold text-tangerine text-lg md:text-xl uppercase leading-tight">
                      {product.name}
                    </h3>
                    <p className="font-mono font-bold text-ink text-base mt-2">
                      {product.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View all link */}
        <div className="text-center mt-12">
          <Link
            to="/menu"
            className="inline-block font-display font-bold text-sm bg-ink text-paper px-8 py-3 rounded-full hover:bg-tangerine transition-all duration-300 no-underline shadow-md hover:shadow-lg"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </div>
    </section>
  )
}
