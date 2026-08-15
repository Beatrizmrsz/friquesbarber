import { ArrowRight, MapPin } from 'lucide-react'
import { whatsappUrl } from '../data/content'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex flex-col overflow-hidden bg-ink lg:min-h-screen lg:flex-row lg:items-center"
    >
      {/* ambient gold glow, extremely subtle */}
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[560px] w-[560px] rounded-full bg-gold/10 blur-[160px]" />

      {/* video column */}
      <div className="relative order-1 flex justify-center px-6 pt-28 pb-10 lg:order-2 lg:w-[40%] lg:justify-end lg:px-10 lg:pt-24 lg:pb-24">
        <div className="relative aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-[2rem] border border-gold-dim/40 shadow-[0_40px_80px_-25px_rgba(0,0,0,0.85)] lg:max-w-[380px]">
          <video
            className="h-full w-full object-cover"
            src="/video/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bone">
              Friques
            </span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-bone-dim">
              Vitória · ES
            </span>
          </div>
        </div>
      </div>

      {/* text column */}
      <div className="relative order-2 flex flex-col justify-center px-6 pb-14 pt-2 lg:order-1 lg:w-[60%] lg:px-16 lg:pb-24 lg:pt-40 xl:px-24">
        <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.32em] text-gold">
          Friques Barbearia · Estilo e confiança
        </p>

        <h1 className="font-display text-balance text-[13vw] leading-[0.98] tracking-tight text-bone sm:text-[64px] lg:text-[68px] xl:text-[76px]">
          Mais que
          <br />
          um corte.
          <br />
          <span className="italic text-gold-light">Uma experiência.</span>
        </h1>

        <p className="mt-7 max-w-md text-[15px] leading-relaxed text-bone-dim sm:text-base">
          Cabelo, barba e cuidado masculino em um ambiente pensado para você.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:scale-[1.03]"
          >
            Agendar horário
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#experiencia"
            className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-bone-dim underline decoration-gold-dim underline-offset-8 transition-colors duration-300 hover:text-bone"
          >
            Conhecer a experiência
          </a>
        </div>

        <div className="mt-12 flex items-center gap-2 border-t border-line pt-6 text-[12px] uppercase tracking-[0.18em] text-bone-dim">
          <MapPin className="h-3.5 w-3.5 text-gold" />
          Jardim da Penha · Vitória — ES
        </div>
      </div>
    </section>
  )
}
