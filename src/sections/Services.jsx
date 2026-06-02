import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: '⚡',
    title: 'Play & Earn',
    desc: 'Engage in quests, battles, and activities across all world zones to earn real digital rewards.',
    color: 'from-amber-500/20 to-transparent',
  },
  {
    icon: '🎭',
    title: 'Build & Own',
    desc: 'Create and own your own spaces, characters, and items as true digital assets on-chain.',
    color: 'from-violet-500/20 to-transparent',
  },
  {
    icon: '🌐',
    title: 'Connect & Share',
    desc: 'Form communities, collaborate on projects, and build lasting bonds across the metaverse.',
    color: 'from-blue-500/20 to-transparent',
  },
  {
    icon: '🏆',
    title: 'Compete & Rise',
    desc: 'Enter tournaments, climb leaderboards, and earn legendary status in Cyberfiction.',
    color: 'from-rose-500/20 to-transparent',
  },
]

export default function Services() {
  const sectionRef = useRef()
  const cardsRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 75%',
        }
      })
    }, sectionRef)

    // Glow hover effect
    const cards = document.querySelectorAll('.service-card')
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        card.style.setProperty('--gx', `${x}px`)
        card.style.setProperty('--gy', `${y}px`)
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-32 px-8 md:px-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <span className="section-tag">What We Offer</span>
          <h2 className="text-5xl md:text-6xl font-black mt-4 leading-tight">
            Your World,<br />
            <span className="gold-text">Your Rules</span>
          </h2>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card glass rounded-2xl p-8 relative overflow-hidden group cursor-none"
              data-hover
              style={{
                '--gx': '50%',
                '--gy': '50%',
              }}
            >
              {/* Dynamic glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle 150px at var(--gx) var(--gy), rgba(201,168,76,0.15), transparent)',
                }}
              />

              {/* Color overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="text-4xl mb-6">{s.icon}</div>
                <h3 className="text-xl font-black mb-3 group-hover:gold-text transition-all duration-300">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>

                <div className="mt-8 flex items-center gap-2 text-amber-400 text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>LEARN MORE</span>
                  <span>→</span>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-amber-400/0 group-hover:border-amber-400/30 rounded-bl-none rounded-tr-2xl transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
