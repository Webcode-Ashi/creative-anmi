import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Select a sample of character frames for gallery
const galleryImages = [
  '/frames/male0001.png', '/frames/male0007.png', '/frames/male0013.png',
  '/frames/male0019.png', '/frames/male0025.png', '/frames/male0031.png',
  '/frames/male0037.png', '/frames/male0043.png', '/frames/male0049.png',
  '/frames/male0055.png', '/frames/male0061.png', '/frames/male0067.png',
]

const row1 = galleryImages.slice(0, 6)
const row2 = galleryImages.slice(6, 12)

function InfiniteRow({ images, direction = 1, speed = 40 }) {
  const trackRef = useRef()

  useEffect(() => {
    const el = trackRef.current
    const totalWidth = el.scrollWidth / 2

    gsap.to(el, {
      x: direction > 0 ? -totalWidth : totalWidth,
      duration: totalWidth / speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: (x) => {
          const n = parseFloat(x)
          if (direction > 0 && n <= -totalWidth) return '0px'
          if (direction < 0 && n >= 0) return `-${totalWidth}px`
          return x
        }
      }
    })
  }, [direction, speed])

  const doubled = [...images, ...images]

  return (
    <div className="overflow-hidden">
      <div ref={trackRef} className="flex  gap-4 w-max">
        {doubled.map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-xl flex-shrink-0 group cursor-none"
            style={{ width: '280px', height: '380px' }}
            data-hover
          >
            <img
              src={img}
              alt={`Character ${i}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 border border-amber-400/0 group-hover:border-amber-400/30 rounded-xl transition-colors duration-300" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  const sectionRef = useRef()
  const headingRef = useRef()

  useEffect(() => {
    gsap.from(headingRef.current.children, {
      opacity: 0, y: 40, stagger: 0.1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
    })
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-32 overflow-hidden  relative">
      <div className="px-8 md:px-16 mb-16">
        <div ref={headingRef} className="max-w-7xl mx-auto flex flex-col align-center justify-center">
          <span className="section-tag">Character Gallery</span>
          <h2 className="text-5xl md:text-7xl font-black leading-none mt-4">
            Meet the<br />
            <span className="gold-text">Citizens</span>
          </h2>
          <p className="text-white/40 mt-6 max-w-md text-sm leading-relaxed">
            Over 300 unique animation frames capturing the life and motion of Cyberfiction's residents.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <InfiniteRow images={row1} direction={1} speed={30} />
        <InfiniteRow images={row2} direction={-1} speed={25} />
      </div>

      {/* Gradient fades on sides */}
      <div className="pointer-events-none absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-black to-transparent z-10" />
    </section>
  )
}
