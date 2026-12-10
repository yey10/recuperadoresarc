import { useState } from 'react';
import { ArrowUpRight, ClipboardCheck, Recycle, UsersRound, Sparkles, ImagePlus, type LucideIcon } from 'lucide-react';

interface Servicio {
  num: string;
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
  color2: string;
  soft: string;
}

const services: Servicio[] = [
  {
    num: '01',
    icon: Recycle,
    title: 'Recolección de aprovechables',
    text: 'Articulamos la recuperación de materiales reciclables para darles una nueva vida dentro de la economía circular.',
    color: '#16a34a',
    color2: '#84cc16',
    soft: '#e7f8ec',
  },
  {
    num: '02',
    icon: ClipboardCheck,
    title: 'Gestión y acompañamiento',
    text: 'Orientamos a organizaciones, comercios y comunidades en la separación en la fuente y la gestión responsable de residuos.',
    color: '#0284c7',
    color2: '#06b6d4',
    soft: '#e3f3fc',
  },
  {
    num: '03',
    icon: UsersRound,
    title: 'Educación ambiental',
    text: 'Compartimos conocimientos y promovemos hábitos sostenibles que hacen posible un cambio real en el territorio.',
    color: '#f59e0b',
    color2: '#f97316',
    soft: '#fff2d9',
  },
];

// Las 4 imágenes medianas distribuidas alrededor de todo el componente con rotaciones y efectos dinámicos
const IMAGENES_FLOTANTES = [
  { id: 'img1', src: 'https://yey10.github.io/ARC/images.jpg', alt: 'Reciclaje 1', top: '-35px', left: '4%', rotate: '-6deg' },
  { id: 'img2', src: 'https://yey10.github.io/ARC/recycle-57136_640.jpg', alt: 'Reciclaje 2', top: '-40px', right: '6%', rotate: '5deg' },
  { id: 'img3', src: 'https://yey10.github.io/ARC/reciclar-tierra-verde_1308-27579.avif', alt: 'Reciclaje 3', bottom: '-45px', left: '8%', rotate: '4deg' },
  { id: 'img4', src: 'https://yey10.github.io/ARC/reciclaje.jpg', alt: 'Reciclaje 4', bottom: '-40px', right: '5%', rotate: '-5deg' },
];

const FUENTE_TITULOS = "'Barlow Condensed', 'Arial Narrow', sans-serif";

const ESTILOS_FLOTANTES = `
.floating-img-card {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
}
.floating-img-card:hover {
  transform: translateY(-8px) scale(1.08) rotate(0deg) !important;
  box-shadow: 0 20px 30px -10px rgba(0,0,0,0.25);
  z-index: 20;
}
`;

export function Services() {
  const [activo, setActivo] = useState<string | null>(null);

  return (
    <section
      className="section services-section"
      id="servicios"
      style={{ position: 'relative', overflow: 'visible', padding: '6rem 0', background: 'linear-gradient(180deg, #effaf3 0%, #ffffff 70%)' }}
    >
      <style>{ESTILOS_FLOTANTES}</style>

      {/* Luces decorativas de fondo */}
      <span aria-hidden="true" style={{ position: 'absolute', top: -140, right: -120, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(132,204,22,0.30) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <span aria-hidden="true" style={{ position: 'absolute', bottom: -160, left: -120, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(2,132,199,0.20) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* 4 IMÁGENES MEDIANAS DISTRIBUIDAS ALREDEDOR DEL COMPONENTE CON EFECTOS */}
      {IMAGENES_FLOTANTES.map((item, idx) => (
        <div
          key={idx}
          className="floating-img-card"
          style={{
            position: 'absolute',
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            width: '130px',
            height: '95px',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '3px solid #ffffff',
            boxShadow: '0 12px 25px -8px rgba(0,0,0,0.18)',
            transform: `rotate(${item.rotate})`,
            zIndex: 10,
            background: '#fff',
            pointerEvents: 'auto',
          }}
        >
          {item.src ? (
            <img
              src={item.src}
              alt={item.alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9', color: '#64748b' }}>
              <ImagePlus size={22} />
              <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>Foto</span>
            </div>
          )}
        </div>
      ))}

      <div className="page-rail" style={{ position: 'relative', zIndex: 5 }}>
        <div className="section-head" style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 3.5rem' }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              background: 'rgba(0, 135, 61, 0.1)',
              border: '1px solid rgba(0, 135, 61, 0.2)',
              color: '#00873d',
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.06em",
              backdropFilter: "blur(6px)",
            }}
          >
            <Sparkles size={14} aria-hidden="true" /> 02 / LO QUE HACEMOS
          </span>
          <h2 style={{ margin: '0.75rem 0 1rem', fontFamily: FUENTE_TITULOS, fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', lineHeight: 1.05, fontWeight: 700, color: '#0f2e22' }}>
            Soluciones que
            <br />
            <span style={{ backgroundImage: 'linear-gradient(90deg, #16a34a, #0284c7)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              cierran el ciclo.
            </span>
          </h2>
          <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.6, color: '#4b5563' }}>
            Trabajamos en cada eslabón de la cadena de aprovechamiento, desde la separación hasta la transformación social.
          </p>
        </div>

        <div className="service-list" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {services.map(({ num, icon: Icon, title, text, color, color2, soft }) => {
            const on = activo === num;
            return (
              <article
                className="service-row"
                key={num}
                onMouseEnter={() => setActivo(num)}
                onMouseLeave={() => setActivo(null)}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '18px 28px',
                  padding: '26px 32px',
                  background: '#fff',
                  border: `2px solid ${on ? color : '#e8efe9'}`,
                  borderRadius: 26,
                  boxShadow: on ? `0 20px 40px -16px ${color}88` : '0 4px 14px rgba(0,0,0,0.04)',
                  transform: on ? 'translateY(-4px)' : 'none',
                  transition: 'transform .25s ease, box-shadow .25s ease, border-color .25s ease',
                }}
              >
                <span
                  className="service-num"
                  style={{ minWidth: 70, fontFamily: FUENTE_TITULOS, fontSize: '3.2rem', fontWeight: 800, lineHeight: 1, color: on ? color : 'transparent', WebkitTextStroke: `2px ${color}`, transition: 'color .25s ease' }}
                >
                  {num}
                </span>

                <span
                  className="service-icon"
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 22,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: on ? `linear-gradient(135deg, ${color}, ${color2})` : soft,
                    transform: on ? 'rotate(-6deg) scale(1.05)' : 'none',
                    transition: 'transform .25s ease, background .25s ease',
                  }}
                >
                  <Icon size={30} strokeWidth={1.8} color={on ? '#fff' : color} aria-hidden="true" />
                </span>

                <div style={{ flex: '1 1 260px' }}>
                  <h3 style={{ margin: '0 0 6px', fontFamily: FUENTE_TITULOS, fontSize: '1.75rem', fontWeight: 600, color: '#0f2e22' }}>{title}</h3>
                  <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.6, color: '#4b5563' }}>{text}</p>
                </div>

                <span
                  className="service-arrow"
                  aria-hidden="true"
                  style={{ width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? color : soft, transition: 'background .25s ease' }}
                >
                  <ArrowUpRight size={22} strokeWidth={2} color={on ? '#fff' : color} />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}