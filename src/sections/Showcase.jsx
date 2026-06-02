import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const showcaseItems = [
  { img: '/kennedy.png', title: 'Kennedy Space', category: 'Zone Alpha', desc: 'Explore the cosmos in our space simulation district.' },
  { img: '/navy-pier.png', title: 'Navy Pier', category: 'Zone Beta', desc: 'The grand harbor meeting point of Cyberfiction.' },
  { img: '/opera.png', title: 'Opera House', category: 'Zone Gamma', desc: 'Where art and digital worlds collide in harmony.' },
  { img: '/msi-chicago.png', title: 'MSI Chicago', category: 'Zone Delta', desc: 'Science and discovery in our innovation district.' },
  { img: '/tommorowland.png', title: 'Tomorrowland', category: 'Zone Epsilon', desc: 'The festival ground for digital celebrations.' },
  { img: '/kikk.png', title: 'KIKK Festival', category: 'Zone Zeta', desc: 'Creative technology gathering of the metaverse.' },
]

function TiltCard({ item, index }) {
  const cardRef = useRef()
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -10
    const rotateY = ((x - centerX) / centerX) * 10

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      duration: 0.3,
      ease: 'power2.out',
      transformPerspective: 1000,
    })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' })
  }

  return (
    <div
      ref={cardRef}
      className="tilt-card  relative rounded-2xl  overflow-hidden cursor-none group"
      style={{ transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-hover
    >
      <div className="aspect-[6/5] relative overflow-hidden">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Glow overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.2) 0%, transparent 70%)',
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6" style={{ transform: 'translateZ(20px)' }}>
          <span className="text-xs text-amber-400 tracking-widest uppercase">{item.category}</span>
          <h3 className="text-xl font-black mt-1 mb-2">{item.title}</h3>
          <p className="text-white/60 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-2 group-hover:translate-y-0">
            {item.desc}
          </p>
        </div>

       
       
      </div>
    </div>
  )
}

export default function Showcase() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const gridRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current.children, {
        opacity: 0, y: 50, stagger: 0.1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
      })

      gsap.from(gridRef.current.children, {
        opacity: 0, y: 80, stagger: 0.1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 70%' }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="showcase" ref={sectionRef} className="py-32 px-8 md:px-16 relative">
      <div className="max-w-8xl mx-auto px-4">
        <div ref={headingRef} className="mb-16 flex flex-col md:flex-row md:items-end justify-evenly  gap-8">
          <div>
            
            <h2 className="text-5xl md:text-7xl font-black leading-none mt-4">
              Explore<br />
              <span className="gold-text">Cyberfiction</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-xs leading-relaxed text-sm">
            Six immersive zones, each with unique environments, activities and communities to discover.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseItems.map((item, i) => (
            <TiltCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
