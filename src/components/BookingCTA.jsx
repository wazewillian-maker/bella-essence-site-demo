import { ArrowUpRight } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

function BookingCTA() {
  return <section className="bg-burnt-rose py-20 text-white"><div className="container-shell relative text-center" data-reveal><span className="mx-auto block h-px w-16 bg-gold" /><h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">Reserve um momento para cuidar de você</h2><p className="mx-auto mt-5 max-w-2xl text-white/75">Agende seu atendimento e descubra o tratamento ideal para realçar ainda mais a sua beleza.</p><a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="button-light mt-8">Agendar pelo WhatsApp <ArrowUpRight size={18} /></a></div></section>
}

export default BookingCTA
