import { Reveal } from './Reveal'
import { productCategories } from '../data/content'

export function Products() {
  return (
    <section className="bg-charcoal px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="max-w-2xl font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
            Seu estilo não termina na cadeira.
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-bone-dim sm:text-base">
            Produtos masculinos premium para levar o cuidado Friques para a sua rotina.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="mt-16 flex flex-wrap items-baseline gap-x-5 gap-y-3 border-t border-line pt-12 lg:mt-20 lg:gap-x-8 lg:pt-16">
            {productCategories.map((category, i) => (
              <span key={category} className="flex items-baseline gap-x-5 lg:gap-x-8">
                <span className="cursor-default font-display text-4xl uppercase tracking-tight text-bone-dim transition-colors duration-300 hover:text-gold-light sm:text-5xl lg:text-6xl">
                  {category}
                </span>
                {i < productCategories.length - 1 && (
                  <span className="font-display text-2xl text-gold-dim sm:text-3xl">/</span>
                )}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
