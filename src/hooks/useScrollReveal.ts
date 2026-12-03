import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    if (!('IntersectionObserver' in window)) return

    const elements = document.querySelectorAll<HTMLElement>(
      '[data-reveal]'
    )

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px 0px 0px',
      }
    )

    elements.forEach(element => {
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      elements.forEach(element =>
        element.classList.add('is-visible')
      )
    }
  }, [])
}
