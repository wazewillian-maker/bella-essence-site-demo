import { ArrowDown, Heart, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-nude pt-28">
      <div className="decorative-orb orb-one -left-28 top-20 h-72 w-72 bg-burnt-rose/10" />
      <div className="decorative-orb orb-two -right-16 bottom-6 h-56 w-56 bg-gold/10" />
      <div className="container-shell grid min-h-[calc(100svh-7rem)] items-center gap-12 py-12 lg:grid-cols-[1.05fr_.95fr] lg:py-16">
        <div className="relative z-10 hero-copy">
          <p className="eyebrow">Realce sua beleza natural</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[.98] text-charcoal sm:text-6xl lg:text-7xl xl:text-[5.2rem]">Cuidado, beleza e <span className="italic text-burnt-rose">autoestima</span> em cada detalhe</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/70">Tratamentos personalizados para você se sentir ainda mais bonita, confiante e especial.</p>
          <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="button-primary justify-center"><MessageCircle size={18} /> Agendar pelo WhatsApp</a>
            <a href="#servicos" className="button-secondary justify-center">Conhecer tratamentos <ArrowDown size={17} /></a>
          </div>
        </div>
        <div className="hero-image relative mx-auto w-full max-w-xl lg:ml-auto">
          <div className="absolute -inset-4 translate-x-5 translate-y-5 rounded-[2.5rem] border border-gold/40" />
          <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=88" alt="Mulher recebendo um tratamento facial na Bella Essence" className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover object-center shadow-2xl shadow-burnt-rose/15" fetchPriority="high" />
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-8 sm:bottom-10">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-burnt-rose/10 text-burnt-rose"><Heart size={20} fill="currentColor" /></span>
            <div><strong className="block font-display text-lg">Atendimento</strong><span className="text-xs text-charcoal/60">100% personalizado</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
