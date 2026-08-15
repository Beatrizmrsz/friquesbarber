import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, whatsappUrl } from '../data/content'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-ink/90 backdrop-blur-md border-b border-line' : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt="Friques Barbearia"
            className="h-11 w-11 rounded-full object-cover sm:h-12 sm:w-12"
          />
          <span className="hidden font-display text-lg tracking-[0.08em] text-bone sm:block">
            FRIQUES
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.14em] text-bone-dim transition-colors duration-300 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-gold/60 px-6 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors duration-300 hover:bg-gold hover:text-ink lg:block"
          >
            Agendar
          </a>
          <button
            type="button"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-bone lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-ink px-6 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-line">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-4 font-display text-2xl text-bone"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-full bg-gold px-6 py-3.5 text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Agendar horário
          </a>
        </div>
      )}
    </header>
  )
}
