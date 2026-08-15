import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand, mapsDirectionsUrl, mapsEmbedSrc } from '../data/content'

export function Location() {
  return (
    <section id="contato" className="bg-charcoal px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="max-w-2xl font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
            Encontre a Friques.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal delay={1} className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <p className="text-lg leading-relaxed text-bone">
                {brand.address.street}
                <br />
                {brand.address.neighborhood}
                <br />
                {brand.address.city}
                <br />
                {brand.address.zip}
              </p>
            </div>

            <div className="mt-10 flex items-start gap-4 border-t border-line pt-8">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <div className="space-y-3">
                {brand.hours.map((h) => (
                  <div key={h.label}>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bone-dim">
                      {h.label}
                    </p>
                    <p className="text-lg text-bone">{h.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              Como chegar
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={2} className="overflow-hidden rounded-2xl border border-line lg:col-span-7">
            <iframe
              title="Localização da Friques Barbearia no Google Maps"
              src={mapsEmbedSrc}
              className="h-[360px] w-full grayscale transition-all duration-700 hover:grayscale-0 lg:h-full lg:min-h-[440px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
