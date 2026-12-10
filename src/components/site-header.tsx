import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Inicio', '#inicio'], ['Quiénes somos', '#quienes-somos'], ['Rutas y frecuencias', '#rutas'],
  ['Servicios', '#servicios'], ['Impacto social', '#impacto'], ['Tarifas', '#tarifas'], ['Contacto', '#contacto'],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner">
      <a href="#inicio" className="brand" aria-label="ARC, ir al inicio" onClick={() => setOpen(false)}>
        <img src="https://horizons-cdn.hostinger.com/36f0d002-cbe2-4e07-a974-2fb934ed2aaa/976c6391f8b9ab8a7a0c74869acaa828.png" alt="Logotipo de la Asociación de Recuperadores de Colombia" width="56" height="56" />
        <span className="brand-name"><strong>ARC</strong><small>Asociación de Recicladores<br />y Recuperadores <br />de Colombia</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Navegación principal">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#contacto">Hablemos <ArrowUpRight size={16} strokeWidth={2} /></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
    </div>
    {open && <nav className="mobile-nav" aria-label="Navegación móvil">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}</nav>}
  </header>;
}
