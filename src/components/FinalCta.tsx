import { ArrowRight, Phone } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand, whatsappUrl } from '../data/content'

export function FinalCta() {
  return (
    <section className="relative flex min-h-[85vh] items-end overflow-hidden bg-ink px-6 py-20 sm:min-h-[75vh] lg:px-16 lg:py-28">
      <img
        src="/images/ambiente-cadeiras.jpg"
        alt="Ambiente da Friques Barbearia"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

      <div className="relative mx-auto w-full max-w-7xl">
        <Reveal>
          <h2 className="max-w-2xl font-display text-balance text-5xl leading-[0.98] text-bone sm:text-6xl lg:text-7xl">
            Seu próximo horário
            <br />
            <span className="italic text-gold-light">começa aqui.</span>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-bone-dim sm:text-base">
            Escolha seu momento. A gente cuida do resto.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              Agendar horário
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={`tel:+${brand.whatsappNumber}`}
              className="inline-flex items-center gap-2.5 text-lg font-medium text-bone transition-colors duration-300 hover:text-gold-light"
            >
              <Phone className="h-4 w-4 text-gold" />
              {brand.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
