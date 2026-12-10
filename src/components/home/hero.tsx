import { useState, type CSSProperties } from 'react';
import { ArrowDownRight, ArrowUpRight, ImagePlus, MapPin, Recycle, Route } from 'lucide-react';

const FUENTE_TITULOS = "'Barlow Condensed', 'Arial Narrow', sans-serif";

const STATS = [
  { id: 'rutas', Icono: Route, valor: '3', texto: 'Macrorrutas en Montería' },
  { id: 'barrios', Icono: MapPin, valor: '70', texto: 'Barrios atendidos' },
  { id: 'materiales', Icono: Recycle, valor: '4', texto: 'Familias de Materiales aprovechables' },
];

// ESPACIO PARA IMÁGENES: pega en src la URL de cada foto (ej. 'https://yey10.github.io/ARC/hero-1.jpg').
// Mientras src sea null se muestra un recuadro de ayuda. Tamaño sugerido: 800×1000 px para la
// primera (vertical) y 800×600 px para las otras dos.
interface ImagenHero {
  id: string;
  src: string | null;
  alt: string;
}

const IMAGENES_HERO: ImagenHero[] = [
  { id: 'img1', src: 'https://yey10.github.io/ARC/IMG-20251002-WA0002.jpg', alt: 'Describe aquí la primera imagen' },
  { id: 'img2', src: 'https://yey10.github.io/ARC/IMG-20251002-WA0021.jpg', alt: 'Describe aquí la segunda imagen' },
  { id: 'img3', src: 'https://yey10.github.io/ARC/IMG-20250303-WA0017.jpg', alt: 'Describe aquí la tercera imagen' },
];

const rail: CSSProperties = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

const ESTILOS_HERO = `
.hero-photo { animation: heroZoom 24s ease-in-out infinite alternate; }
@keyframes heroZoom { from { transform: scale(1.04); } to { transform: scale(1.14); } }

.hero-blob { position: absolute; border-radius: 50%; filter: blur(60px); pointer-events: none; animation: heroFloat 10s ease-in-out infinite; }
.hero-blob-1 { top: -140px; right: -100px; width: 420px; height: 420px; background: rgba(163, 230, 53, 0.28); }
.hero-blob-2 { bottom: 80px; left: -140px; width: 460px; height: 460px; background: rgba(20, 184, 166, 0.3); animation-delay: -5s; }
@keyframes heroFloat { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(26px, -22px) scale(1.08); } }

.hero-dot { width: 8px; height: 8px; border-radius: 50%; background: #a3e635; box-shadow: 0 0 0 0 rgba(163, 230, 53, 0.7); animation: heroPulse 2s infinite; }
@keyframes heroPulse { 70% { box-shadow: 0 0 0 10px rgba(163, 230, 53, 0); } 100% { box-shadow: 0 0 0 0 rgba(163, 230, 53, 0); } }

.hero-fade { animation: heroFade .8s ease both; }
.hero-fade-2 { animation-delay: .12s; }
.hero-fade-3 { animation-delay: .24s; }
.hero-fade-4 { animation-delay: .36s; }
@keyframes heroFade { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }

.hero-btn { display: inline-flex; align-items: center; gap: 8px; padding: 15px 28px; border-radius: 999px; font-weight: 700; font-size: 1rem; text-decoration: none; transition: transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease; }
.hero-btn:hover { transform: translateY(-3px); }
.hero-btn:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.hero-btn-lime { background: #a3e635; color: #0f2e22; box-shadow: 0 14px 26px -10px rgba(163, 230, 53, 0.7); }
.hero-btn-lime:hover { background: #bef264; box-shadow: 0 18px 30px -10px rgba(163, 230, 53, 0.9); }
.hero-btn-ghost { border: 2px solid rgba(255, 255, 255, 0.7); color: #fff; backdrop-filter: blur(6px); background: rgba(255, 255, 255, 0.08); }
.hero-btn-ghost:hover { background: #fff; color: #0b5a94; }

.hero-stat { transition: transform .25s ease, background-color .25s ease; }
.hero-stat:hover { transform: translateY(-5px); background: rgba(255, 255, 255, 0.2); }

.hero-more { display: inline-flex; align-items: center; gap: 6px; color: #d9f99d; text-decoration: none; font-weight: 700; transition: color .2s ease; }
.hero-more:hover { color: #fff; }
.hero-more:focus-visible { outline: 3px solid #fff; outline-offset: 3px; border-radius: 6px; }
.hero-more svg { transition: transform .2s ease; }
.hero-more:hover svg { transform: translateY(3px); }

.hero-frame { position: relative; overflow: hidden; border-radius: 28px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.12); backdrop-filter: blur(10px); box-shadow: 0 30px 60px -24px rgba(0,0,0,0.55); transition: transform .3s ease, box-shadow .3s ease; }
.hero-frame:hover { transform: translateY(-6px); box-shadow: 0 36px 70px -24px rgba(0,0,0,0.65); }
.hero-frame img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s ease; }
.hero-frame:hover img { transform: scale(1.06); }
.hero-frame-vacio { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; text-align: center; padding: 16px; border: 2px dashed rgba(217, 249, 157, 0.6); color: #d9f99d; }

@media (prefers-reduced-motion: reduce) {
  .hero-photo, .hero-blob, .hero-dot, .hero-fade { animation: none; }
  .hero-btn, .hero-stat, .hero-more svg { transition: none; }
  .hero-btn:hover, .hero-stat:hover, .hero-more:hover svg { transform: none; }
  .hero-frame, .hero-frame img { transition: none; }
  .hero-frame:hover, .hero-frame:hover img { transform: none; }
}
`;

function MarcoImagen({ img, estilo }: { img: ImagenHero; estilo?: CSSProperties }) {
  const [fallo, setFallo] = useState<boolean>(false);
  const hayImagen = img.src && !fallo;

  return (
    <div className={`hero-frame${hayImagen ? '' : ' hero-frame-vacio'}`} style={estilo}>
      {hayImagen ? (
        <img src={img.src as string} alt={img.alt} loading="lazy" onError={() => setFallo(true)} />
      ) : (
        <>
          <ImagePlus size={34} aria-hidden="true" />
          <strong style={{ fontFamily: FUENTE_TITULOS, fontSize: '1.2rem', letterSpacing: '0.04em' }}>
            Espacio para imagen
          </strong>
          <small style={{ color: 'rgba(255,255,255,0.8)' }}>Pega la URL en IMAGENES_HERO</small>
        </>
      )}
    </div>
  );
}

function CollageHero() {
  return (
    <div
      className="hero-fade hero-fade-4"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr',
        gap: 16,
        height: 'clamp(320px, 42vw, 480px)',
      }}
    >
      <MarcoImagen img={IMAGENES_HERO[0]} estilo={{ gridRow: '1 / span 2' }} />
      <MarcoImagen img={IMAGENES_HERO[1]} />
      <MarcoImagen img={IMAGENES_HERO[2]} />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      style={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        background: '#06281b',
        minHeight: 'min(100svh, 880px)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style>{ESTILOS_HERO}</style>

      <img
        className="hero-photo"
        src="https://images.hostinger.com/2d953b93-2761-4c9c-b54a-7b9c2eb49df7.png"
        alt="Recuperador de oficio organizando materiales aprovechables en un centro de reciclaje"
        width="1600"
        height="900"
        fetchPriority="high"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Capas de color de marca: azul → verde, y oscurecido inferior para legibilidad */}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(11, 90, 148, 0.82) 0%, rgba(0, 135, 61, 0.55) 55%, rgba(20, 184, 166, 0.25) 100%)' }}
      />
      <div
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6, 40, 27, 0.25) 0%, rgba(6, 40, 27, 0.55) 55%, rgba(6, 40, 27, 0.95) 100%)' }}
      />
      <span className="hero-blob hero-blob-1" aria-hidden="true" />
      <span className="hero-blob hero-blob-2" aria-hidden="true" />

      {/* Contenido principal */}
      <div
        className="page-rail"
        style={{ ...rail, position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '7rem 24px 3rem', width: '100%' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
          {/* Columna izquierda: texto */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span
              className="hero-fade"
              style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 10, padding: '7px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.35)', color: '#fff', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', backdropFilter: 'blur(6px)' }}
            >
              <span className="hero-dot" aria-hidden="true" /> DESDE MONTERÍA PARA COLOMBIA
            </span>

            <h1
              id="hero-title"
              className="hero-fade hero-fade-2"
              style={{ margin: '22px 0 20px', fontFamily: FUENTE_TITULOS, fontWeight: 700, fontSize: 'clamp(3.2rem, 7vw, 5.6rem)', lineHeight: 0.98, letterSpacing: '0.01em', maxWidth: 880, textShadow: '0 6px 30px rgba(0,0,0,0.35)' }}
            >
              El futuro se{' '}
              <em style={{ fontStyle: 'normal', color: '#d9f99d' }}>
                recupera
              </em>{' '}
              juntos.
            </h1>

            <p
              className="hero-fade hero-fade-3"
              style={{ margin: 0, maxWidth: 600, fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', lineHeight: 1.7, color: 'rgba(255,255,255,0.92)' }}
            >
              Impulsamos la labor del reciclador de oficio, basados en una economía circular y una gestión ambiental con las personas en el municipio.
            </p>

            <div className="hero-fade hero-fade-4" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 34 }}>
              <a className="hero-btn hero-btn-lime" href="#quienes-somos">
                Conoce nuestra labor <ArrowUpRight size={19} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a className="hero-btn hero-btn-ghost" href="#contacto">
                Trabaja con nosotros <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columna derecha: espacio para imágenes */}
          <CollageHero />
        </div>

        {/* Cifras rápidas (salen de las macrorrutas y materiales del sitio) */}
        <ul
          style={{ listStyle: 'none', margin: '56px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16, maxWidth: 820 }}
        >
          {STATS.map(({ id, Icono, valor, texto }) => (
            <li
              key={id}
              className="hero-stat"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', borderRadius: 20, background: 'rgba(255,255,255,0.13)', border: '1px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(10px)' }}
            >
              <span
                aria-hidden="true"
                style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(163, 230, 53, 0.22)', color: '#d9f99d', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >
                <Icono size={24} />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <strong style={{ fontFamily: FUENTE_TITULOS, fontSize: '2rem', lineHeight: 1, fontWeight: 800 }}>{valor}</strong>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)' }}>{texto}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Barra inferior */}
      <div style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.18)', background: 'rgba(6, 40, 27, 0.55)', backdropFilter: 'blur(8px)' }}>
        <div
          className="page-rail"
          style={{ ...rail, padding: '18px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em' }}
        >
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>ASOCIACIÓN DE RECUPERADORES DE COLOMBIA</span>
          <a className="hero-more" href="#quienes-somos">
            DESCUBRE MÁS <ArrowDownRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}