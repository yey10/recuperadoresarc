import type { CSSProperties } from 'react';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Sparkles } from 'lucide-react';

const FUENTE_TITULOS = "'Barlow Condensed', 'Arial Narrow', sans-serif";

const EXPLORA = [
  { href: '#quienes-somos', texto: 'Quiénes somos' },
  { href: '#portafolio', texto: 'Portafolio de servicios' },
  { href: '#labor-social', texto: 'Labor social' },
  { href: '#rutas', texto: 'Rutas y frecuencias' },
  { href: '#reporte-toneladas', texto: 'Impacto ambiental' },
];

const ATENCION = [
  { href: '#macrorrutas', texto: 'Macrorrutas por comuna' },
  { href: '#tarifas', texto: 'Tarifas' },
  { href: '#normatividad', texto: 'Normatividad' },
];

const rail: CSSProperties = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

const tituloColumna: CSSProperties = {
  margin: '0 0 18px',
  fontFamily: FUENTE_TITULOS,
  fontSize: '1.35rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: '#d9f99d',
};

const ESTILOS_FOOTER = `
.footer-blob { position: absolute; border-radius: 50%; filter: blur(70px); pointer-events: none; animation: footerFloat 12s ease-in-out infinite; }
.footer-blob-1 { top: -160px; right: -120px; width: 420px; height: 420px; background: rgba(163, 230, 53, 0.14); }
.footer-blob-2 { bottom: -180px; left: -140px; width: 460px; height: 460px; background: rgba(20, 184, 166, 0.16); animation-delay: -6s; }
@keyframes footerFloat { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(22px, -18px) scale(1.07); } }

.footer-link { display: inline-flex; align-items: center; gap: 8px; width: fit-content; color: rgba(255,255,255,0.78); text-decoration: none; font-size: 0.97rem; transition: color .2s ease, transform .2s ease; }
.footer-link::before { content: ''; width: 0; height: 2px; border-radius: 2px; background: #a3e635; transition: width .2s ease; }
.footer-link:hover { color: #fff; transform: translateX(2px); }
.footer-link:hover::before { width: 14px; }
.footer-link:focus-visible, .footer-btn:focus-visible, .footer-top-btn:focus-visible { outline: 3px solid #a3e635; outline-offset: 3px; border-radius: 8px; }

.footer-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 26px; border-radius: 999px; font-weight: 700; font-size: 0.98rem; text-decoration: none; background: #a3e635; color: #0f2e22; box-shadow: 0 14px 26px -10px rgba(163, 230, 53, 0.7); transition: transform .2s ease, box-shadow .2s ease, background-color .2s ease; white-space: nowrap; }
.footer-btn:hover { transform: translateY(-3px); background: #bef264; box-shadow: 0 18px 30px -10px rgba(163, 230, 53, 0.9); }

.footer-card { transition: transform .25s ease, background-color .25s ease; }
.footer-card:hover { transform: translateY(-4px); background: rgba(255,255,255,0.1); }

.footer-top-btn { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.25); color: #fff; text-decoration: none; font-weight: 600; font-size: 0.82rem; transition: background-color .2s ease, color .2s ease; }
.footer-top-btn:hover { background: #fff; color: #0b5a94; }

@media (prefers-reduced-motion: reduce) {
  .footer-blob { animation: none; }
  .footer-link, .footer-link::before, .footer-btn, .footer-card, .footer-top-btn { transition: none; }
  .footer-link:hover, .footer-btn:hover, .footer-card:hover { transform: none; }
}
`;

export function SiteFooter() {
  const anio = new Date().getFullYear();

  return (
    <footer
      style={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        background: 'linear-gradient(160deg, #06281b 0%, #0a3a2a 55%, #0b3a5b 100%)',
      }}
    >
      <style>{ESTILOS_FOOTER}</style>
      <span className="footer-blob footer-blob-1" aria-hidden="true" />
      <span className="footer-blob footer-blob-2" aria-hidden="true" />

      {/* Filete de color de marca */}
      <div aria-hidden="true" style={{ height: 6, background: 'linear-gradient(90deg, #0b5a94, #00873d, #a3e635)' }} />

      <div className="page-rail" style={{ ...rail, position: 'relative', zIndex: 1, paddingTop: 56 }}>
        {/* Banda de llamado a la acción */}
        <div
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24, padding: 'clamp(24px, 4vw, 36px)', borderRadius: 28, background: 'linear-gradient(135deg, #0b5a94 0%, #00873d 100%)', boxShadow: '0 25px 50px -16px rgba(0, 135, 61, 0.55)' }}
        >
          <div style={{ maxWidth: 620 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em' }}>
              <Sparkles size={13} aria-hidden="true" /> RECICLAR ES TRANSFORMAR
            </span>
            <h2 style={{ margin: '12px 0 6px', fontFamily: FUENTE_TITULOS, fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 700, lineHeight: 1.05 }}>
              ¿Listo para <span style={{ color: '#d9f99d' }}>recuperar juntos</span>?
            </h2>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>
              Cuéntanos tu zona y tu necesidad, y coordinamos la recolección y el aprovechamiento contigo.
            </p>
          </div>
          <a className="footer-btn" href="#contacto">
            Escríbenos <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>

        {/* Columnas */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 40, padding: '56px 0 48px' }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <img
                src="https://horizons-cdn.hostinger.com/36f0d002-cbe2-4e07-a974-2fb934ed2aaa/976c6391f8b9ab8a7a0c74869acaa828.png"
                alt=""
                width="58"
                height="58"
                style={{ borderRadius: 16, background: 'rgba(255,255,255,0.1)', padding: 5, border: '1px solid rgba(255,255,255,0.22)' }}
              />
              <strong style={{ fontFamily: FUENTE_TITULOS, fontSize: '2.4rem', fontWeight: 800, letterSpacing: '0.06em', lineHeight: 1 }}>ARC</strong>
            </div>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.78)', lineHeight: 1.7, fontSize: '0.97rem' }}>
              Asociación de Recicladores y Recuperadores de Colombia. Trabajamos por el reconocimiento del reciclaje de oficio y por territorios más sostenibles.
            </p>
          </div>

          <nav aria-label="Explora">
            <h3 style={tituloColumna}>Explora</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {EXPLORA.map((l) => (
                <a key={l.href} className="footer-link" href={l.href}>{l.texto}</a>
              ))}
            </div>
          </nav>

          <nav aria-label="Atención">
            <h3 style={tituloColumna}>Atención</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {ATENCION.map((l) => (
                <a key={l.href} className="footer-link" href={l.href}>{l.texto}</a>
              ))}
              <a className="footer-link" href="#contacto" style={{ color: '#d9f99d', fontWeight: 700 }}>
                Escríbenos <Mail size={15} aria-hidden="true" />
              </a>
            </div>
          </nav>

          <div>
            <h3 style={tituloColumna}>Visítanos</h3>
            <div
              className="footer-card"
              style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 18, borderRadius: 20, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}
            >
              <span
                aria-hidden="true"
                style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(163, 230, 53, 0.2)', color: '#d9f99d', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >
                <MapPin size={22} />
              </span>
              <div>
                <strong style={{ display: 'block', marginBottom: 4 }}>Montería, Córdoba</strong>
                <span style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
                  Calle 12C #9-80 Local 1
                </span>
              </div>
            </div>
            <span
              style={{ display: 'inline-block', marginTop: 14, padding: '6px 14px', borderRadius: 999, background: 'rgba(163, 230, 53, 0.16)', border: '1px solid rgba(163, 230, 53, 0.4)', color: '#d9f99d', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}
            >
              Alcance nacional
            </span>
          </div>
        </div>

        {/* Barra inferior */}
        <div
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14, padding: '22px 0 28px', borderTop: '1px solid rgba(255,255,255,0.16)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}
        >
          <span>© {anio} ARC. Todos los derechos reservados.</span>
          <span style={{ fontFamily: FUENTE_TITULOS, fontSize: '1.2rem', letterSpacing: '0.06em', color: '#d9f99d', fontWeight: 700 }}>
            Reciclar es transformar.
          </span>
          <a className="footer-top-btn" href="#inicio">
            Volver arriba <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}