import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <Reveal className={center ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-grape-500">
        <span className="h-px w-6 bg-grape-500/70" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-grape-950">{title}</h2>
      {text && <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">{text}</p>}
    </Reveal>
  )
}
