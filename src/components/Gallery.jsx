import { useEffect, useState } from 'react'
import { Expand, X } from 'lucide-react'
import { GALLERY_IMAGES } from '../utils/siteData.js'

function Gallery() {
  const [selected, setSelected] = useState(null)
  useEffect(() => {
    if (!selected) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', onKeyDown); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = '' }
  }, [selected])

  return <section id="resultados" className="section-space bg-white"><div className="container-shell">
    <div className="section-heading" data-reveal><p className="eyebrow">Transformações reais</p><h2>Resultados que encantam</h2><p>Detalhes que revelam cuidado, técnica e a beleza única de cada cliente.</p></div>
    <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">{GALLERY_IMAGES.map((image, index) => <button key={image.src} onClick={() => setSelected(image)} className={`gallery-item group ${index === 0 || index === 5 ? 'md:col-span-2' : ''}`} aria-label={`Ampliar: ${image.alt}`} data-reveal><img src={image.src} alt={image.alt} loading="lazy" /><span className="gallery-overlay"><Expand size={25} /></span></button>)}</div>
  </div>
  {selected && <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Imagem ampliada" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Fechar imagem"><X /></button><img src={selected.src} alt={selected.alt} className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain" /></div>}
  </section>
}

export default Gallery
