import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Generate frame filenames — every 3rd from 1..298
const FRAME_COUNT = 100
const frameFiles = []
for (let i = 0; i < FRAME_COUNT; i++) {
  const n = (i * 3) + 1
  const padded = String(n).padStart(4, '0')
  frameFiles.push(`/frames/male${padded}.png`)
}

export default function Hero() {
  const canvasRef = useRef()
  const containerRef = useRef()
  const textRef = useRef()
  const tagRef = useRef()
  const ctaRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Preload images
    const images = []
    let loadedCount = 0
    const imageSeq = { frame: 0 }

    const render = () => {
      const img = images[Math.round(imageSeq.frame)]
      if (!img || !img.complete) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const w = img.width * scale
      const h = img.height * scale
      const x = (canvas.width - w) / 2
      const y = (canvas.height - h) / 2
      ctx.drawImage(img, x, y, w, h)
    }

    frameFiles.forEach((src, i) => {
      const img = new Image()
      img.src = src
      img.onload = () => {
        loadedCount++
        if (i === 0) render()
      }
      images.push(img)
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      }
    })

    tl.to(imageSeq, {
      frame: FRAME_COUNT - 1,
      snap: 'frame',
      ease: 'none',
      onUpdate: render,
    })

    // Hero text animations
    gsap.from(tagRef.current, { opacity: 0, y: 30, duration: 1, delay: 0.3, ease: 'power3.out' })
    gsap.from(textRef.current?.children, { opacity: 0, y: 60, stagger: 0.15, duration: 1.2, delay: 0.6, ease: 'power3.out' })
    gsap.from(ctaRef.current, { opacity: 0, y: 40, duration: 1, delay: 1.2, ease: 'power3.out' })

    return () => {
      window.removeEventListener('resize', resize)
      tl.kill()
    }
  }, [])

  return (
    <section ref={containerRef} id="hero" className="relative" style={{ height: '500vh' }}>
      {/* Sticky canvas viewport */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Aurora gradient bg */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-black to-amber-900/10" />
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-[120px]"
            style={{ background: 'radial-gradient(circle, #c9a84c 0%, transparent 70%)' }}
          />
        </div>

        {/* Character canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full" />

        {/* Overlay gradient for text */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />

        {/* Hero content */}
        <div className="absolute inset-0 z-30 flex flex-col justify-center px-12 md:px-24">
          <div ref={tagRef}>
            <span className="section-tag">Metaverse Experience</span>
          </div>

          <div ref={textRef} className="overflow-hidden">
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-black leading-none tracking-tighter mb-2">
              <span className="block">CYBER</span>
              <span className="block gold-text">FICTION</span>
              <span className="block text-white/20 text-4xl md:text-5xl font-light tracking-widest mt-4">
                IS THE REAL STORY
              </span>
            </h1>
          </div>

          <p className="text-white/50 text-sm tracking-widest max-w-sm mt-8 leading-relaxed">
            A decentralized community creating new values and profits through play in the virtual world.
          </p>

          <div ref={ctaRef} className="flex gap-4 mt-10">
            <button className="magnetic-btn gold-gradient text-black font-black text-xs" data-hover>
              Enter Metaverse
            </button>
            <button className="magnetic-btn border border-white/20 text-white text-xs" data-hover>
              Explore More
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3">
          <span className="text-white/30 text-xs tracking-widest uppercase">Scroll to explore</span>
          <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>

        {/* Corner decorations */}
        <div className="absolute top-8 right-8 z-30 text-xs text-white/20 tracking-widest">APRIL, 2023</div>

        {/* Floating particles */}
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-amber-400/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDuration: `${3 + Math.random() * 4}s`,
                animationDelay: `${Math.random() * 3}s`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite alternate`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          from { transform: translateY(0px) scale(1); opacity: 0.3; }
          to { transform: translateY(-20px) scale(1.5); opacity: 0.8; }
        }
      `}</style>
    </section>
  )
}
