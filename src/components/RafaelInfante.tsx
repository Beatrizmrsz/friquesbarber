import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { Reveal } from './Reveal'

export function RafaelInfante() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  const toggleSound = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setMuted(el.muted)
  }

  return (
    <section className="bg-charcoal px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-gold">
            Uma visita que virou conteúdo
          </p>
          <h2 className="mt-4 font-display text-balance text-4xl leading-[1.05] text-bone sm:text-5xl">
            Rafael Infante também passou por aqui.
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-bone-dim sm:text-base">
            Uma visita à Friques que virou conteúdo.
          </p>
        </Reveal>

        <Reveal delay={1} className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div className="relative aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-[2rem] border border-gold-dim/40 shadow-[0_40px_80px_-25px_rgba(0,0,0,0.85)]">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src="/video/rafael-infante.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Ativar som' : 'Desativar som'}
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-bone backdrop-blur-md transition-colors duration-300 hover:bg-black/60"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
