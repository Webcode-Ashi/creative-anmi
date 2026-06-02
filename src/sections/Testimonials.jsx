import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: 'Cyberfiction changed how I think about digital ownership. My character is truly mine, and the world never stops surprising.',
    author: 'Alex M.',
    role: 'Zone Pioneer',
    frame: '/frames/male0049.png',
  },
  {
    quote: 'The immersive zones are unlike anything else. I spent 3 hours in the Opera House and still haven\'t seen everything.',
    author: 'Priya S.',
    role: 'World Builder',
    frame: '/frames/male0061.png',
  },
  {
    quote: 'The play-to-earn mechanics actually work. I\'ve funded real projects from what I earn exploring Cyberfiction.',
    author: 'Jordan T.',
    role: 'Meta-Entrepreneur',
    frame: '/frames/male0073.png',
  },
]

export default function Testimonials() {
  const sectionRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        opacity: 0, y: 50, stagger: 0.2, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="testimonials" ref={sectionRef} className="py-32 px-8 md:px-16 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-tag">Community Stories</span>
          <h2 className="text-5xl md:text-6xl font-black mt-4">
            What Players <span className="gold-text">Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card glass rounded-2xl p-8 relative overflow-hidden group"
              data-hover
            >
              {/* Quote mark */}
              <div className="text-6xl font-serif text-amber-400/20 absolute top-4 right-6">"</div>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-amber-400/20 flex-shrink-0">
                  <img src={t.frame} alt={t.author} className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="font-bold text-sm">{t.author}</div>
                  <div className="text-xs text-amber-400/70 tracking-widest">{t.role}</div>
                </div>
              </div>

              <p className="text-white/60 text-sm leading-relaxed italic">{t.quote}</p>

              {/* Stars */}
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-amber-400 text-xs">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
