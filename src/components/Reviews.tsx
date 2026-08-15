import { Star } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand, testimonials } from '../data/content'

export function Reviews() {
  return (
    <section id="avaliacoes" className="bg-ink px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-gold">
            Prova social
          </p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-4 max-w-2xl font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
            Quem conhece, recomenda.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal delay={1} className="lg:col-span-4">
            <div className="flex items-baseline gap-1">
              <span className="font-display text-7xl text-bone sm:text-8xl">
                {brand.rating.score.toFixed(1)}
              </span>
              <span className="font-display text-3xl text-gold">★</span>
            </div>
            <div className="mt-3 flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-3 text-sm uppercase tracking-[0.14em] text-bone-dim">
              {brand.rating.count} avaliações no Google
            </p>
          </Reveal>

          <div className="divide-y divide-line lg:col-span-8">
            {testimonials.map((quote, i) => (
              <Reveal key={quote} delay={((i + 1) as 1 | 2 | 3)} className="py-8 first:pt-0 lg:py-10">
                <span className="font-display text-4xl leading-none text-gold-dim">“</span>
                <p className="mt-2 max-w-2xl font-display text-xl italic leading-relaxed text-bone sm:text-2xl">
                  {quote}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
