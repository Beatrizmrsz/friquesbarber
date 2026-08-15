import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { whatsappUrl } from '../data/content'

export function Loyalty() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-20 lg:px-16 lg:py-28">
      <img
        src="/images/logo-ambiente.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <Reveal>
          <h2 className="max-w-lg font-display text-balance text-3xl leading-[1.1] text-bone sm:text-4xl lg:text-5xl">
            Quem conhece a Friques, volta.
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-bone-dim">
            Faça parte do programa de fidelidade Friques.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:scale-[1.03]"
          >
            Quero fazer parte
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
