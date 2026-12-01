import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { stats } from '../data/content'
import Reveal from './Reveal'

function Counter({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass grid grid-cols-2 gap-y-10 rounded-3xl px-6 py-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <div className="text-gradient font-display text-4xl font-extrabold sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm text-slate-600">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
