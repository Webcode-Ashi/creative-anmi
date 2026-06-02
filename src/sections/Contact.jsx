import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef()
  const formRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(formRef.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-8 md:px-16 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }}
        />
        {/* Floating assets */}
        <img src="/frames/male0001.png" alt="" className="absolute right-0 bottom-0 w-64 opacity-10 object-cover" />
        <img src="/phone.png" alt="" className="absolute left-10 top-20 w-32 opacity-5 object-contain" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="section-tag">Get In Touch</span>
          <h2 className="text-5xl md:text-6xl font-black mt-4 leading-tight">
            Enter the<br />
            <span className="gold-text">Metaverse</span>
          </h2>
          <p className="text-white/40 mt-6 max-w-sm mx-auto text-sm leading-relaxed">
            Join thousands of pioneers already building the future of digital experience.
          </p>
        </div>

        <div ref={formRef} className="glass rounded-3xl p-10">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="text-xs text-white/40 tracking-widest uppercase mb-2 block">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-amber-400/50 transition-colors placeholder:text-white/20"
              />
            </div>
            <div>
              <label className="text-xs text-white/40 tracking-widest uppercase mb-2 block">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-amber-400/50 transition-colors placeholder:text-white/20"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs text-white/40 tracking-widest uppercase mb-2 block">Zone of Interest</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-amber-400/50 transition-colors">
              <option value="" className="bg-black">Select a zone</option>
              <option value="kennedy" className="bg-black">Kennedy Space</option>
              <option value="navy" className="bg-black">Navy Pier</option>
              <option value="opera" className="bg-black">Opera House</option>
              <option value="msi" className="bg-black">MSI Chicago</option>
              <option value="tmrwlnd" className="bg-black">Tomorrowland</option>
              <option value="kikk" className="bg-black">KIKK Festival</option>
            </select>
          </div>

          <div className="mb-8">
            <label className="text-xs text-white/40 tracking-widest uppercase mb-2 block">Message</label>
            <textarea
              rows={4}
              placeholder="Tell us about yourself..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-amber-400/50 transition-colors resize-none placeholder:text-white/20"
            />
          </div>

          <button className="magnetic-btn gold-gradient text-black font-black text-xs w-full justify-center" data-hover>
            Enter Cyberfiction →
          </button>
        </div>
      </div>
    </section>
  )
}
