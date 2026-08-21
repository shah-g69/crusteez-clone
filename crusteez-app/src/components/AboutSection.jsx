import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const paragraphText =
  "At Crusteez, snacking is effortless. Fresh, fast, and always satisfying, whenever you're craving something delicious. Our grab-and-go menu is designed for speed and quality, giving you the perfect snack, anytime. We believe great food shouldn't keep you waiting — it should be ready when you are."

export default function AboutSection() {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])

  useEffect(() => {
    const words = wordsRef.current.filter(Boolean)
    if (words.length === 0) return

    // Set initial state: all words white/transparent
    gsap.set(words, { color: 'rgba(255,247,232,0.2)' })

    // Animate words to orange based on scroll progress
    const tl = gsap.to(words, {
      color: '#E84D2F',
      stagger: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 0.5,
      },
    })

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  const words = paragraphText.split(' ')

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink text-paper py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-tangerine/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container-center relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-full dial flex items-center justify-center shadow-lg shadow-tangerine/20">
              <span className="w-5 h-5 bg-ink rounded-full"></span>
            </div>
          </div>

          {/* Label */}
          <p className="font-mono text-xs tracking-[0.3em] text-tangerine mb-6 uppercase">
            Who We Are
          </p>

          {/* Animated Paragraph — word-by-word scroll reveal */}
          <p className="font-display text-xl md:text-2xl lg:text-3xl font-bold leading-relaxed md:leading-relaxed">
            {words.map((word, i) => (
              <span
                key={i}
                ref={(el) => (wordsRef.current[i] = el)}
                className="inline-block mr-[0.3em]"
                style={{ color: 'rgba(255,247,232,0.2)' }}
              >
                {word}
              </span>
            ))}
          </p>

          {/* ABOUT US Link */}
          <div className="mt-12">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-display font-bold text-tangerine hover:text-gold text-lg transition-all duration-300 no-underline group"
            >
              ABOUT US
              <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
