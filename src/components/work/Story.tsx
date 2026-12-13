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
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          for (const step of steps)
            step.parentElement?.toggleAttribute('data-current', step === entry.target)
        }
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )
    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={styles.story}>
      {children}
    </div>
  )
}
