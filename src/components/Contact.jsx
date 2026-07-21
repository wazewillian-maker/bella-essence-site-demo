import { useState } from 'react'
import { AtSign as Instagram, Clock3, MapPin, MessageCircle } from 'lucide-react'
import { SERVICES, SITE } from '../utils/siteData.js'
import { openWhatsApp } from '../utils/whatsapp.js'

function Contact() {
  const [errors, setErrors] = useState({})
  const submit = (event) => {
    event.preventDefault(); const form = new FormData(event.currentTarget)
    const data = Object.fromEntries(form); const nextErrors = {}
    if (!data.name.trim()) nextErrors.name = 'Informe seu nome.'
    if (data.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Informe um telefone válido.'
    if (!data.service) nextErrors.service = 'Escolha um serviço.'
    setErrors(nextErrors); if (Object.keys(nextErrors).length) return
    openWhatsApp(`Olá! Sou ${data.name}.\nTelefone: ${data.phone}\nServiço desejado: ${data.service}\nMensagem: ${data.message || 'Gostaria de mais informações.'}`)
  }
  const info = [
    { icon: MessageCircle, label: 'WhatsApp', value: SITE.whatsappDisplay }, { icon: Instagram, label: 'Instagram', value: SITE.instagramHandle },
    { icon: MapPin, label: 'Localização', value: SITE.location }, { icon: Clock3, label: 'Atendimento', value: 'Seg. a sex.: 9h às 19h · Sáb.: 9h às 17h' },
  ]
  return <><section id="contato" className="section-space bg-nude"><div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
    <div data-reveal><p className="eyebrow">Fale com a gente</p><h2 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">Vamos cuidar de você?</h2><p className="mt-5 max-w-md leading-relaxed text-charcoal/65">Conte o que você procura. Nossa equipe responderá com carinho para encontrar o melhor horário e tratamento.</p><div className="mt-9 space-y-5">{info.map(({ icon: Icon, label, value }) => <div key={label} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-burnt-rose"><Icon size={20} /></span><div><strong className="block text-sm">{label}</strong><span className="text-sm text-charcoal/60">{value}</span></div></div>)}</div></div>
    <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-burnt-rose/5 sm:p-10" noValidate data-reveal><div className="grid gap-5 sm:grid-cols-2"><Field label="Nome" name="name" placeholder="Seu nome" error={errors.name} /><Field label="Telefone" name="phone" type="tel" placeholder="(47) 99999-9999" error={errors.phone} /><label className="field sm:col-span-2">Serviço desejado<select name="service" defaultValue="" aria-invalid={Boolean(errors.service)}><option value="" disabled>Selecione um tratamento</option>{SERVICES.map((service) => <option key={service.name}>{service.name}</option>)}</select>{errors.service && <span>{errors.service}</span>}</label><label className="field sm:col-span-2">Mensagem<textarea name="message" rows="4" placeholder="Como podemos ajudar?" /></label></div><button className="button-primary mt-6 w-full justify-center" type="submit">Solicitar atendimento <MessageCircle size={18} /></button></form>
  </div></section><section aria-label="Localização da Bella Essence" className="map-section"><iframe title="Mapa demonstrativo de Bombinhas, Santa Catarina" src="https://www.openstreetmap.org/export/embed.html?bbox=-48.520%2C-27.170%2C-48.450%2C-27.100&layer=mapnik" loading="lazy" /></section></>
}

function Field({ label, error, ...props }) { return <label className="field">{label}<input {...props} aria-invalid={Boolean(error)} />{error && <span>{error}</span>}</label> }
export default Contact
