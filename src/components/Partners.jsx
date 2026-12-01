import { partners } from '../data/content'
import SectionHeading from './SectionHeading'

export default function Partners() {
  const row = [...partners, ...partners]
  return (
    <section id="partners" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Vendor Partners"
          title="Powered by world-class technology brands"
          text="We work with leading global vendors so you get genuine products, certified expertise and full warranty support."
        />
      </div>

      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track flex w-max gap-5">
          {row.map((p, i) => (
            <div
              key={i}
              className="glass group flex h-20 min-w-[220px] items-center justify-center rounded-2xl px-6 font-display text-lg font-semibold text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-grape-500/40 hover:text-grape-950 hover:shadow-[0_10px_40px_-10px_rgba(106,36,179,0.4)]"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
