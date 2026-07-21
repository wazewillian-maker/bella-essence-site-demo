import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '../utils/siteData.js'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => { document.body.style.overflow = isOpen ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [isOpen])
  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 16)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b border-black/5 backdrop-blur-xl ${isScrolled ? 'is-scrolled bg-cream/98' : 'bg-cream/90'}`}>
      <div className="container-shell flex h-20 items-center justify-between gap-5">
        <a href="#inicio" className="group leading-none" aria-label="Bella Essence — início">
          <span className="block font-display text-2xl font-semibold tracking-wide text-burnt-rose">{SITE.name}</span>
          <span className="mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.35em] text-gold">{SITE.tagline}</span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => <a key={link.href} className="nav-link" href={link.href}>{link.label}</a>)}
        </nav>
        <a className="button-primary hidden sm:inline-flex" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">Agendar horário</a>
        <button className="icon-button lg:hidden" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu lg:hidden ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
        <nav className="container-shell flex flex-col gap-1 py-6" aria-label="Navegação mobile">
          {NAV_LINKS.map((link) => <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="rounded-xl px-4 py-3 text-lg hover:bg-white">{link.label}</a>)}
          <a className="button-primary mt-4 justify-center sm:hidden" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">Agendar horário</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
