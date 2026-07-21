import { Check, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

function FeaturedTreatment() {
  return <section className="section-space bg-soft-rose"><div className="container-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
    <div className="relative" data-reveal><img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85" alt="Tratamento premium de limpeza de pele" loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl" /><div className="absolute -bottom-5 -right-3 rounded-2xl bg-white p-5 shadow-xl sm:right-8"><span className="font-display text-3xl font-semibold text-burnt-rose">Glow</span><span className="block text-xs uppercase tracking-widest text-charcoal/50">natural e saudável</span></div></div>
    <div data-reveal><p className="eyebrow">Tratamento em destaque</p><h2 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">Sua pele merece esse cuidado</h2><p className="mt-6 text-lg leading-relaxed text-charcoal/68">Recupere a luminosidade, a maciez e a aparência saudável da sua pele com um atendimento personalizado.</p><ul className="mt-7 space-y-3 text-sm text-charcoal/75">{['Avaliação individual da pele', 'Protocolo adaptado às suas necessidades', 'Produtos seguros e selecionados'].map((item) => <li key={item} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-burnt-rose text-white"><Check size={14} /></span>{item}</li>)}</ul><a className="button-primary mt-9" href={getWhatsAppUrl('Olá! Gostaria de agendar uma avaliação para limpeza de pele.')} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Agendar avaliação</a></div>
  </div></section>
}

export default FeaturedTreatment
