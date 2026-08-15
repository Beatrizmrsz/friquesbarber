import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../data/content'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar horário pelo WhatsApp"
      className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_30px_-8px_rgba(200,151,63,0.6)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} fill="currentColor" />
    </a>
  )
}
