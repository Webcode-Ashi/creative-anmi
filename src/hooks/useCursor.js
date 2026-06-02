import { useEffect } from 'react'
import gsap from 'gsap'

export function useCursor() {
  useEffect(() => {
    const cursor = document.querySelector('.cursor')
    const follower = document.querySelector('.cursor-follower')
    if (!cursor || !follower) return

    const move = (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.05 })
      gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.2 })
    }

    const hover = () => {
      cursor.classList.add('hovering')
      follower.classList.add('hovering')
    }
    const unhover = () => {
      cursor.classList.remove('hovering')
      follower.classList.remove('hovering')
    }

    window.addEventListener('mousemove', move)

    const addHover = () => {
      document.querySelectorAll('a, button, .magnetic-btn, .tilt-card, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', hover)
        el.addEventListener('mouseleave', unhover)
      })
    }
    addHover()
    setTimeout(addHover, 1000)

    return () => window.removeEventListener('mousemove', move)
  }, [])
}
