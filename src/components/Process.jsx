import { motion } from 'framer-motion'
import { process } from '../data/content'
import SectionHeading from './SectionHeading'
import { staggerParent, staggerChild } from './variants'

export default function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How We Work"
          title="A simple, proven delivery process"
          text="Four clear stages take you from first conversation to a fully supported solution."
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ originX: 0 }}
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-grape-500 via-grape-300 to-lime-brand lg:block"
          />

          <motion.ol
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {process.map((p) => (
              <motion.li key={p.step} variants={staggerChild} className="group relative">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-grape-400/40 bg-white font-display text-lg font-bold text-grape-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-grape-500 group-hover:shadow-[0_0_30px_rgba(106,36,179,0.35)]">
                  {p.step}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-grape-950">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
