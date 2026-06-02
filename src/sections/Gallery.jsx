import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  '/frames/male0001.png', '/frames/male0007.png', '/frames/male0013.png',
  '/frames/male0019.png', '/frames/male0025.png', '/frames/male0031.png',
  '/frames/male0037.png', '/frames/male0043.png', '/frames/male0049.png',
  '/frames/male0055.png', '/frames/male0061.png', '/frames/male0067.png',
]

const row1 = galleryImages.slice(0, 6)
const row2 = galleryImages.slice(6, 12)

const Row = ({ images, direction = 1, innerRef }) => {
  const doubled = [...images, ...images, ...images]
  return (
    <div className="overflow-hidden">
      <div ref={innerRef} className="flex gap-4 w-max" style={{ transform: direction > 0 ? 'translateX(0)' : 'translateX(-20%)' }}>
        {doubled.map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-xl flex-shrink-0 group cursor-none"
            style={{ width: '280px', height: '380px' }}
            data-hover
          >
            <img src={img} alt={`Character ${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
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
  const track1Ref = useRef()
  const track2Ref = useRef()

  useGSAP(() => {
    // Heading animation
    gsap.from(headingRef.current.children, {
      opacity: 0, y: 40, stagger: 0.1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
    })

    // Pinning & sliding animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200%', // Pin for 2x viewport height for a longer scroll
        scrub: 1,
        pin: true,
      }
    })

    tl.to(track1Ref.current, { x: '-30%', ease: 'none' }, 0)
    tl.to(track2Ref.current, { x: '10%', ease: 'none' }, 0)
  }, { scope: sectionRef })

  return (
    <section id="gallery" ref={sectionRef} className="py-20 overflow-hidden relative min-h-screen flex flex-col justify-center">
      <div className="px-8 md:px-16 mb-16">
        <div ref={headingRef} className="max-w-7xl mx-auto flex flex-col align-center justify-center">
         
          
          
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Row images={row1} direction={1} innerRef={track1Ref} />
        <Row images={row2} direction={-1} innerRef={track2Ref} />
      </div>

      {/* Gradient fades on sides */}
      <div className="pointer-events-none absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-black to-transparent z-10" />
    </section>
  )
}
