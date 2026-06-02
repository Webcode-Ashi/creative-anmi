import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef()

  useEffect(() => {
    gsap.from(navRef.current, { y: -80, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.5 })

    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Characters', 'Showcase', 'Contact']

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between transition-all duration-500 ${
        scrolled ? 'glass' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
          <span className="text-black font-black text-xs">CF</span>
        </div>
        <span className="font-black tracking-widest text-sm">
          <span className="gold-text">CYBER</span>FICTION
        </span>
      </div>

      <ul className="hidden md:flex items-center gap-10">
        {links.map(link => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              data-hover
              className="text-xs tracking-widest uppercase text-white/60 hover:text-white transition-colors duration-300"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button
        data-hover
        className="magnetic-btn border border-white/10 text-white text-xs"
      >
        Enter World
      </button>
    </nav>
  )
}
