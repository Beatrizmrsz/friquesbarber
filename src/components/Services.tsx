import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { whatsappUrl } from '../data/content'

const services = [
  {
    n: '01',
    title: 'Corte',
    text: 'Cortes modernos, personalizados e com acabamento preciso.',
    image: '/images/modelo-corte.jpg',
  },
  {
    n: '02',
    title: 'Barba',
    text: 'Definição, cuidado e acabamento em cada detalhe.',
    image: '/images/modelo-barba.jpg',
  },
  {
    n: '03',
    title: 'Cabelo + Barba',
    text: 'A experiência completa para quem busca praticidade e resultado.',
    image: '/images/modelo-002.jpg',
  },
  {
    n: '04',
    title: 'Tratamentos',
    text: 'Cuidados capilares personalizados.',
    image: '/images/modelo-003.jpg',
  },
]

export function Services() {
  return (
    <section id="servicos" className="bg-ink px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="max-w-xl font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
              Seu estilo, do seu jeito.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
            >
              Agendar
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 divide-y divide-line lg:mt-20">
          {services.map((service, i) => (
            <Reveal
              key={service.n}
              className={`flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:gap-14 lg:py-14 ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="overflow-hidden rounded-2xl lg:w-[42%]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[280px] w-full object-cover transition-transform duration-[1200ms] hover:scale-105 lg:h-[380px]"
                />
              </div>
              <div className="flex flex-1 items-start gap-5 lg:gap-8">
                <span className="font-display text-lg text-gold-dim lg:text-xl">
                  {service.n}
                </span>
                <div>
                  <h3 className="font-display text-3xl text-bone sm:text-4xl lg:text-5xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-bone-dim sm:text-base">
                    {service.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
