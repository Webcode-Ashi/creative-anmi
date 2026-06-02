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
  rotationX: rotateX,
  rotationY: rotateY,
  duration: 0.4,
  overwrite: true,
  ease: 'power3.out',
})
  }
  const handleMouseLeave = () => {
  setHovered(false)

  gsap.to(cardRef.current, {
    rotationX: 0,
    rotationY: 0,
    duration: 0.8,
    ease: 'expo.out',
  })
}
useEffect(() => {
  gsap.to(cardRef.current, {
    y: -12,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: index * 0.2,
  })
}, [])

  return (
    <div
  ref={cardRef}
  className="tilt-card relative mt-10 rounded-3xl overflow-hidden group border border-white/10 bg-white/[0.02] backdrop-blur-sm"
  style={{
    transformStyle: 'preserve-3d',
    perspective: '1200px',
  }}
  onMouseMove={handleMouseMove}
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={handleMouseLeave}
>
      <div className="aspect-[6/5] relative overflow-hidden">
       <img
  src={item.img}
  alt={item.title}
  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
  loading="lazy"
  draggable="false"
  style={{
    backfaceVisibility: 'hidden',
    transform: 'translateZ(0)',
  }}
/>
<div
  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
  style={{
    background:
      'linear-gradient(180deg, rgba(201,168,76,0.08) 0%, rgba(201,168,76,0.25) 100%)',
  }}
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
        <div
  className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center z-20"
  style={{ transform: 'translateX(-50%) translateZ(40px)' }}
>
  <span className="text-xs text-amber-400 tracking-[0.3em] uppercase block mb-2">
    {item.category}
  </span>

  <h3 className="text-2xl font-black text-white drop-shadow-lg">
    {item.title}
  </h3>

  <p
    className="
      text-white/70 text-sm mt-2 max-w-xs mx-auto
      opacity-0 group-hover:opacity-100
      transition-all duration-500
      translate-y-3 group-hover:translate-y-0
    "
  >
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
      gsap.from('.tilt-card', {
  opacity: 0,
  y: 100,
  scale: 0.9,
  duration: 1.2,
  stagger: 0.15,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: gridRef.current,
    start: 'top 75%',
  },
})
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

        <div
  ref={gridRef}
  className="grid grid-cols-1 mt-10 md:grid-cols-2 lg:grid-cols-3 gap-8"
>
          {showcaseItems.map((item, i) => (
            <TiltCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
