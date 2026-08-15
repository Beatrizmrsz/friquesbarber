import { Reveal } from './Reveal'

const featured = [
  {
    title: 'PS5',
    text: 'Porque até a espera pode ser divertida.',
    image: '/images/videogame.png',
    imgClass: 'group-hover:scale-105',
  },
  {
    title: 'Cadeira de massagem',
    text: 'Um momento para desacelerar.',
    image: '/images/massagem.jpg',
    imgClass: 'object-[center_18%] group-hover:scale-105',
  },
]

const supporting = [
  {
    title: 'Bebidas de cortesia',
    text: 'Hospitalidade faz parte da experiência.',
    image: '/images/geladeira.jpg',
  },
  {
    title: 'Ambiente climatizado',
    text: 'Conforto em todos os detalhes.',
    image: '/images/ambiente-cadeiras.jpg',
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="bg-charcoal px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-gold">
            A experiência Friques
          </p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-4 max-w-2xl font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
            Mais que uma barbearia.
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-bone-dim sm:text-base">
            Um espaço para cuidar do visual, relaxar, se divertir e aproveitar o momento.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          {featured.map((item, i) => (
            <Reveal
              key={item.title}
              as="figure"
              delay={(i + 1) as 1 | 2}
              className="group relative overflow-hidden rounded-2xl lg:col-span-6"
            >
              <img
                src={item.image}
                alt={item.title}
                className={`h-[380px] w-full object-cover transition-transform duration-[1200ms] lg:h-[440px] ${item.imgClass}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-display text-2xl text-bone sm:text-3xl">{item.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-bone-dim">{item.text}</p>
              </figcaption>
            </Reveal>
          ))}

          {supporting.map((item, i) => (
            <Reveal
              key={item.title}
              as="figure"
              delay={(i + 1) as 1 | 2}
              className="group relative overflow-hidden rounded-2xl lg:col-span-6"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[320px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl text-bone">{item.title}</h3>
                <p className="mt-1.5 text-sm text-bone-dim">{item.text}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
