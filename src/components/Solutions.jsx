import { useState } from 'react'
import { motion } from 'framer-motion'
import { solutions } from '../data/content'
import { staggerParent, staggerChild } from './variants'
import SectionHeading from './SectionHeading'
import Icon from './Icons'
import { art } from './art'

function CardMedia({ item }) {
  const [failed, setFailed] = useState(false)
  const Art = art[item.icon]
  const showPhoto = item.image && !failed

  return (
    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-grape-50 via-grape-100/60 to-white">
      {showPhoto ? (
        <>
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-grape-950/70 via-grape-900/10 to-transparent" />
          <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-grape-600 shadow-lg backdrop-blur transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Icon name={item.icon} size={22} />
          </div>
        </>
      ) : (
        <Art className="relative h-44 w-auto transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
      )}
    </div>
  )
}

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Solutions"
          title="Everything your business needs to run on technology"
          text="From the data center to the desktop, we supply and integrate complete solutions across the IT stack."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {solutions.map((s) => {
            return (
              <motion.article
                key={s.title}
                variants={staggerChild}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-3xl border border-grape-100 bg-white shadow-[0_10px_40px_-20px_rgba(63,22,112,0.25)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(106,36,179,0.4)]"
              >
                <CardMedia item={s} />

                <div className="p-7">
                  <h3 className="text-xl font-semibold text-grape-950">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{s.text}</p>
                  <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-grape-600">
                    Request a quote
                    <Icon name="arrow" size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </a>
                </div>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-grape-500 to-lime-brand transition-all duration-500 group-hover:w-full" />
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
