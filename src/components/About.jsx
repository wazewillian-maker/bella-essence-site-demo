function About() {
  const stats = [['500+', 'atendimentos'], ['5', 'anos de experiência'], ['200+', 'clientes satisfeitas']]
  return <section id="sobre" className="section-space bg-cream"><div className="container-shell grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
    <div className="relative" data-reveal><div className="absolute -left-5 -top-5 h-full w-full rounded-[2rem] border border-gold/35" /><img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1000&q=85" alt="Especialista da Bella Essence" loading="lazy" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover" /></div>
    <div data-reveal><p className="eyebrow">Sobre a Bella Essence</p><h2 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">Beleza com cuidado e propósito</h2><div className="mt-6 space-y-4 leading-relaxed text-charcoal/68"><p>Na Bella Essence, acreditamos que cada pessoa possui uma beleza única. Nosso propósito é proporcionar momentos de cuidado, bem-estar e transformação por meio de tratamentos personalizados e atendimento humanizado.</p><p>Utilizamos técnicas atualizadas, produtos de qualidade e cuidamos de cada detalhe para que você tenha uma experiência segura, confortável e especial.</p></div><div className="mt-10 grid grid-cols-3 gap-3 border-t border-gold/25 pt-8">{stats.map(([number, label]) => <div key={label}><strong className="block font-display text-3xl text-burnt-rose sm:text-4xl">{number}</strong><span className="mt-1 block text-xs leading-snug text-charcoal/60 sm:text-sm">{label}</span></div>)}</div></div>
  </div></section>
}

export default About
