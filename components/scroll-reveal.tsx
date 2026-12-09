'use client'

import { useEffect } from 'react'

/** Fades in [data-reveal] elements. Content stays visible without JavaScript. */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('reveal-hidden')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add('reveal-hidden')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return null
}
