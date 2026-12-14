'use client'
import { useEffect, useRef } from 'react'
import styles from './Story.module.css'

export default function Story({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root || !('IntersectionObserver' in window)) return
    const steps = Array.from(root.querySelectorAll('section > div'))
    steps[0]?.parentElement?.setAttribute('data-current', '')
    let observer: IntersectionObserver
    function observeSteps() {
      observer?.disconnect()
      // Percentage root margins can be width-relative even on the vertical axis.
      const inset = Math.floor(window.innerHeight * 0.4)
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            for (const step of steps)
              step.parentElement?.toggleAttribute('data-current', step === entry.target)
          }
        },
        { rootMargin: `-${inset}px 0px` }
      )
      steps.forEach((step) => observer.observe(step))
    }
    observeSteps()
    window.addEventListener('resize', observeSteps)
    return () => {
      window.removeEventListener('resize', observeSteps)
      observer.disconnect()
    }
  }, [])
  return (
    <div ref={ref} className={styles.story}>
      {children}
    </div>
  )
}
