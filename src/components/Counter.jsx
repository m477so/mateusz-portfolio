import { useEffect, useRef, useState } from 'react'

export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(value); return }
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 1200, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <span ref={ref}>{n}{suffix}</span>
}
