import { motion } from 'framer-motion'
import { services, whyUs } from '../data/content'
import Reveal from './Reveal'
import { staggerParent, staggerChild } from './variants'
import SectionHeading from './SectionHeading'
import Icon from './Icons'

export default function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-grape-50 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Left: why us */}
        <div>
          <SectionHeading
            center={false}
            eyebrow="Why GRAPETZA"
            title="More than a supplier. A value added partner."
            text="A Value Added Reseller doesn't just sell products, we add design, integration, financing and support so you get a working solution, not a box."
          />
          <ul className="mt-8 space-y-4">
            {whyUs.map((item, i) => (
              <Reveal key={item} delay={i * 0.07} y={16}>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-grape-100 text-grape-600">
                    <Icon name="check" size={14} />
                  </span>
                  <span className="text-slate-600">{item}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right: services */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={staggerChild}
              whileHover={{ scale: 1.03 }}
              className="glass group relative rounded-3xl p-7 transition-colors hover:border-grape-300/40 hover:bg-white"
            >
              <span className="font-display text-5xl font-extrabold text-grape-950/[0.06] transition-colors group-hover:text-grape-300">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-grape-950">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
