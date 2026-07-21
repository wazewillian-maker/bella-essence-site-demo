import { useEffect } from 'react'

export function useScrollReveal({
  direction = 'up',
  delay = 0,
  duration = 700,
  distance = 28,
  once = true,
} = {}) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    elements.forEach((element) => {
      element.classList.add('reveal-ready')
      element.dataset.direction ||= direction
      element.style.setProperty('--reveal-delay', `${element.dataset.delay ?? delay}ms`)
      element.style.setProperty('--reveal-duration', `${element.dataset.duration ?? duration}ms`)
      element.style.setProperty('--reveal-distance', `${element.dataset.distance ?? distance}px`)
    })

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          if (entry.target.dataset.once !== 'false' && once) observer.unobserve(entry.target)
        } else if (entry.target.dataset.once === 'false' || !once) {
          entry.target.classList.remove('is-visible')
        }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -7% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [delay, direction, distance, duration, once])
}
