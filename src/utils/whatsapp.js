import { SITE } from './siteData.js'

export function getWhatsAppUrl(message = 'Olá! Gostaria de agendar um horário na Bella Essence.') {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message) {
  window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}
