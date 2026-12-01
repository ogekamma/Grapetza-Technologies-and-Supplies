import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Icon from './Icons'
import { useState } from 'react'
import { Laptop, Router, Camera, Ups } from './Illustrations'
import { photos } from '../data/content'

const words = ['Technology', 'that', 'works', 'for', 'your', 'business.']

const floaters = [
  { Art: Laptop, pos: 'left-[-2%] top-[4%] w-[42%]', d: 0, z: 70 },
  { Art: Camera, pos: 'right-[-2%] top-[10%] w-[34%]', d: 0.8, z: 90 },
  { Art: Router, pos: 'left-[0%] bottom-[2%] w-[38%]', d: 1.6, z: 80 },
  { Art: Ups, pos: 'right-[2%] bottom-[0%] w-[30%]', d: 2.4, z: 60 },
]

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 18 })
  const sy = useSpring(my, { stiffness: 80, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section id="home" className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 lg:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-grape-200/60 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-16 right-10 h-72 w-72 rounded-full bg-lime-brand/20 blur-[110px]"
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
         

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-grape-950 sm:text-5xl lg:text-6xl">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.3 + i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`mr-3 inline-block ${w === 'works' ? 'text-gradient' : ''}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
          >
            GRAPETZA Technologies &amp; Supplies combines genuine hardware, licensed software and expert
            services into complete IT solutions, designed, supplied, deployed and supported end to end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-grape-600 px-7 py-3.5 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(106,36,179,0.6)] transition-colors hover:bg-grape-700"
            >
              Get a Free Consultation
              <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#solutions"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-grape-800 transition-colors hover:border-grape-400 hover:bg-white"
            >
              Explore Solutions
            </motion.a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600"
          >
            {['Genuine products', 'Warranty backed', 'Certified engineers'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-grape-100 text-grape-600">
                  <Icon name="check" size={12} />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Equipment composition */}
        <motion.div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{ perspective: 1100 }}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
        >
          <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative h-full w-full">
            <div className="absolute inset-[6%] overflow-hidden rounded-[2.5rem] border border-grape-100 bg-gradient-to-br from-grape-100 via-white to-grape-50 shadow-[0_30px_80px_-30px_rgba(63,22,112,0.45)]">
              {!photoFailed && (
                <img
                  src={photos.hero}
                  alt="Server racks in a data center"
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-grape-900/50 via-grape-700/15 to-transparent" />
            </div>

            {floaters.map(({ Art, pos, d, z }) => (
              <motion.div
                key={pos}
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: d, ease: 'easeInOut' }}
                className={`glass absolute rounded-2xl p-1.5 shadow-lg shadow-grape-900/10 ${pos}`}
                style={{ translateZ: z }}
              >
                <Art className="w-full" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
