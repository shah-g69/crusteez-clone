import { Link } from 'react-router-dom'

import { useState } from 'react'

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    setSubscribed(true)
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <footer className="bg-[#1E1E1E] text-paper/70">
      {/* Main footer content */}
      <div className="container-center py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1: Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="font-display font-bold text-paper text-sm tracking-wide mb-4">
              SUBSCRIBE TO OUR NEWSLETTER
            </h4>
            <form onSubmit={handleSubscribe} className="flex gap-0">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 min-w-0 px-4 py-3 rounded-l-full bg-paper/10 border border-paper/15 text-paper placeholder:text-paper/30 focus:outline-none focus:border-tangerine font-body text-sm"
              />
              <button type="submit" className="flex-shrink-0 font-display font-bold text-xs bg-paper text-ink px-5 py-3 rounded-r-full hover:bg-tangerine hover:text-paper transition-all duration-300 cursor-pointer">
                {subscribed ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}
              </button>
            </form>
          </div>

          {/* Column 2: Info */}
          <div>
            <h4 className="font-display font-bold text-paper text-sm tracking-wide mb-4">
              INFO
            </h4>
            <ul className="space-y-2.5 text-sm list-none p-0">
              <li><Link to="/about" className="hover:text-tangerine transition-colors no-underline text-paper/60">About Us</Link></li>
              <li><Link to="/menu" className="hover:text-tangerine transition-colors no-underline text-paper/60">Loyalty Program</Link></li>

              <li><Link to="/menu" className="hover:text-tangerine transition-colors no-underline text-paper/60">Blogs</Link></li>
              <li><Link to="/about" className="hover:text-tangerine transition-colors no-underline text-paper/60">Press & Media</Link></li>
            </ul>
          </div>

          {/* Column 3: Learn More */}
          <div>
            <h4 className="font-display font-bold text-paper text-sm tracking-wide mb-4">
              LEARN MORE
            </h4>
            <ul className="space-y-2.5 text-sm list-none p-0">
              <li><Link to="/about" className="hover:text-tangerine transition-colors no-underline text-paper/60">Terms & Conditions</Link></li>
              <li><Link to="/about" className="hover:text-tangerine transition-colors no-underline text-paper/60">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Column 4: Keep in Touch */}
          <div>
            <h4 className="font-display font-bold text-paper text-sm tracking-wide mb-4">
              KEEP IN TOUCH
            </h4>
            <ul className="space-y-2.5 text-sm list-none p-0">
              <li className="text-paper/60">051-111-557-799</li>
              <li><Link to="/about" className="hover:text-tangerine transition-colors no-underline text-paper/60">Our Locations</Link></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-tangerine transition-colors no-underline text-paper/60">Instagram</a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-tangerine transition-colors no-underline text-paper/60">Facebook</a></li>
              <li><a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="hover:text-tangerine transition-colors no-underline text-paper/60">Download our App</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="container-center">
        <div className="border-t border-paper/10"></div>
      </div>

      {/* Bottom bar: logo left, copyright right */}
      <div className="container-center py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="w-8 h-8 rounded-full dial flex items-center justify-center">
            <span className="w-2.5 h-2.5 bg-ink rounded-full"></span>
          </span>
          <span className="font-display text-xl font-extrabold text-tangerine">Crusteez</span>
        </Link>
        <p className="text-xs text-paper/30">
          &copy; 2026 Crusteez. All rights reserved
        </p>
      </div>
    </footer>
  )
}
