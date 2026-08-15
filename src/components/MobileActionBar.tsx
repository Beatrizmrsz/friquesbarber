import { CalendarCheck, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../data/content'

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-ink/95 backdrop-blur-md sm:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 border-r border-line py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-bone"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-gold py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink"
      >
        <CalendarCheck className="h-4 w-4" />
        Agendar
      </a>
    </div>
  )
}
