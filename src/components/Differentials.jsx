import { Award, HeartHandshake, Leaf, Sparkles } from 'lucide-react'

const items = [
  { icon: HeartHandshake, title: 'Atendimento personalizado', text: 'Cada detalhe pensado para você.' },
  { icon: Award, title: 'Profissionais especializadas', text: 'Técnica, experiência e cuidado.' },
  { icon: Leaf, title: 'Produtos de qualidade', text: 'Segurança em todos os tratamentos.' },
  { icon: Sparkles, title: 'Ambiente confortável', text: 'Um espaço para você relaxar.' },
]

function Differentials() {
  return <section className="border-y border-gold/15 bg-white"><div className="container-shell grid sm:grid-cols-2 lg:grid-cols-4">{items.map(({ icon: Icon, title, text }, index) => <article key={title} className="flex gap-4 border-gold/15 px-4 py-8 lg:border-r lg:last:border-0" data-reveal data-direction="up" data-delay={index * 80}><span className="text-gold"><Icon size={27} strokeWidth={1.5} /></span><div><h2 className="font-display text-xl font-semibold">{title}</h2><p className="mt-1 text-sm text-charcoal/60">{text}</p></div></article>)}</div></section>
}

export default Differentials
