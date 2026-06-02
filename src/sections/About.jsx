import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef()
  const imageRef = useRef()
  const contentRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content reveal
      gsap.from(contentRef.current.children, {
        opacity: 0,
        x: -60,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      })

      // Image parallax
      gsap.to(imageRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  

  return (
    <section id="about" ref={sectionRef} className="min-h-screen py-32 px-8 md:px-16 relative overflow-hidden" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ background: 'var(--gold)' }} />

      <div className="max-w-7xl  grid md:grid-cols-2 gap-16 flex justify-center  items-center">
        {/* Image side */}
        <div className="relative" ref={imageRef}>
          <div className="relative rounded-2xl  overflow-hidden aspect-[3/4]">
            <img
              src="/anmii.png"
              alt="Cyberfiction World"
              className="w-full h-full object-contain"
              loading="lazy"
            />
           

            
          </div>

          {/* Decorative element */}
          <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border border-amber-400/20 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border border-amber-400/10" />
          </div>
        </div>

        {/* Content side */}
        <div ref={contentRef} className="flex flex-col gap-2">
          
          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            A New Kind of{' '}
            <span className="gold-text">Metaverse</span>
            <br />
            Experience
          </h2>

         
          <p className="text-white/50 leading-relaxed">
            Don't compete, don't fight — cooperate and share with each other, and enjoy
            it together. So you can stand there in the not-too-distant future and dream
            of another new future.
          </p>

          <div className="flex flex-col gap-4 mt-4">
            {['Decentralized Ownership', 'Play-to-Earn Mechanics', 'Cross-platform Identity'].map(feature => (
              <div key={feature} className="flex items-center gap-4">
                <div className="w-8 h-px bg-amber-400/50 flex-shrink-0" />
                <span className="text-white/70 text-sm tracking-wide">{feature}</span>
              </div>
            ))}
          </div>

          <button className="magnetic-btn gold-gradient text-black font-black text-xs self-start mt-4" data-hover>
            Join The World →
          </button>
        </div>
      </div>
    </section>
  )
}
