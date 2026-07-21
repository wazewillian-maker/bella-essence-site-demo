import { Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../utils/siteData.js'

function Testimonials() {
  return <section id="depoimentos" className="section-space bg-white"><div className="container-shell"><div className="section-heading" data-reveal><p className="eyebrow">Histórias de cuidado</p><h2>O que nossas clientes dizem</h2></div><div className="scroll-cards mt-14">{TESTIMONIALS.map((item) => <article key={item.name} className="testimonial-card" data-reveal><div className="flex justify-between"><div className="flex gap-1 text-gold" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill="currentColor" />)}</div><Quote className="text-burnt-rose/20" size={35} fill="currentColor" /></div><blockquote className="mt-6 flex-1 font-display text-xl leading-relaxed text-charcoal/80">“{item.quote}”</blockquote><div className="mt-7 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-soft-rose font-semibold text-burnt-rose">{item.initials}</span><span className="text-sm font-semibold">{item.name}</span></div></article>)}</div></div></section>
}

export default Testimonials
