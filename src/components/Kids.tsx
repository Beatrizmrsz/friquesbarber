import { Reveal } from './Reveal'

export function Kids() {
  return (
    <section className="bg-charcoal px-6 py-20 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-gold">
            Para toda a família
          </p>
          <h2 className="mt-4 font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl">
            Estilo para todas as idades.
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-bone-dim sm:text-base">
            Uma experiência de cuidado também para os pequenos.
          </p>
        </Reveal>

        <div className="relative mb-8 lg:col-span-7">
          <Reveal
            as="figure"
            className="ml-[18%] overflow-hidden rounded-2xl sm:ml-[22%] lg:ml-[24%]"
          >
            <img
              src="/images/infantil-01.jpg"
              alt="Atendimento infantil na Friques"
              className="h-[300px] w-full object-cover sm:h-[360px] lg:h-[420px]"
            />
          </Reveal>
          <Reveal
            as="figure"
            delay={1}
            className="absolute -bottom-8 left-0 w-[52%] overflow-hidden rounded-2xl border-4 border-charcoal shadow-2xl sm:w-[46%]"
          >
            <img
              src="/images/infantil-02.jpg"
              alt="Corte infantil na Friques"
              className="h-[180px] w-full object-cover sm:h-[220px] lg:h-[260px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
