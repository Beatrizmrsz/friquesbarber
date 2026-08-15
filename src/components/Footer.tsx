import { ArrowUpRight } from 'lucide-react'
import { brand, navLinks, whatsappUrl } from '../data/content'
import { InstagramIcon } from './icons/InstagramIcon'

export function Footer() {
  return (
    <footer className="bg-ink px-6 pb-8 pt-16 lg:px-16 lg:pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-line pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Friques Barbearia"
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="font-display text-xl tracking-[0.08em] text-bone">FRIQUES</span>
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone-dim">
              Estilo e confiança. Cabelo, barba e cuidado masculino em Jardim da Penha, Vitória —
              ES.
            </p>

            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-gold/50 px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
            >
              <InstagramIcon className="h-4 w-4" />
              Acompanhe a Friques
            </a>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bone-dim">
              Navegação
            </p>
            <nav className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[15px] text-bone transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bone-dim">
              Contato
            </p>
            <div className="mt-5 space-y-3 text-[15px] text-bone">
              <p>
                {brand.address.street}
                <br />
                {brand.address.neighborhood}, {brand.address.city}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gold-light transition-colors duration-300 hover:text-gold"
              >
                {brand.phoneDisplay}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <p className="text-bone-dim">{brand.instagramHandle}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-[12px] uppercase tracking-[0.1em] text-bone-dim sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Friques Barbearia. Todos os direitos reservados.</p>
          <p>Jardim da Penha · Vitória — ES</p>
        </div>
      </div>
    </footer>
  )
}
