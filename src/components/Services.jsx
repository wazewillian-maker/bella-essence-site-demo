import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../utils/siteData.js'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

function Services() {
  return (
    <section id="servicos" className="section-space bg-cream">
      <div className="container-shell">
        <div className="section-heading" data-reveal><p className="eyebrow">Experiências Bella</p><h2>Nossos tratamentos</h2><p>Cuidados pensados para valorizar sua beleza e proporcionar bem-estar.</p></div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service, index) => <article key={service.name} className="service-card group" data-reveal data-direction="up" data-delay={(index % 3) * 75}>
            <div className="overflow-hidden"><img src={service.image} alt={service.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-1 flex-col p-6"><h3 className="font-display text-2xl font-semibold">{service.name}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/65">{service.description}</p><p className="mt-5 text-sm font-semibold text-burnt-rose">{service.price}</p><a href={getWhatsAppUrl(`Olá! Gostaria de agendar o serviço: ${service.name}.`)} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-sm font-semibold text-charcoal hover:text-burnt-rose">Quero agendar <ArrowUpRight size={18} /></a></div>
          </article>)}
        </div>
      </div>
    </section>
  )
}

export default Services
