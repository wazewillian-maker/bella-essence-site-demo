import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

function WhatsAppButton() { return <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="whatsapp-float group" aria-label="Conversar pelo WhatsApp"><span className="whatsapp-tooltip">Fale com a gente</span><MessageCircle size={27} fill="currentColor" /></a> }
export default WhatsAppButton
