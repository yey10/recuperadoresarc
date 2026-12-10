import { ArrowUpRight, Sparkles } from 'lucide-react';

const images = [
  { src: 'https://yey10.github.io/ARC/comunidad2.jpg', alt: 'Recuperadores y aliados en una jornada comunitaria de reconocimiento', width: 1568, height: 1176 },
  { src: 'https://horizons-cdn.hostinger.com/36f0d002-cbe2-4e07-a974-2fb934ed2aaa/ee650734c7b62fca80cad763537a7417.jpg', alt: 'Niños participan en una actividad de educación ambiental de ARC', width: 960, height: 1280 },
  { src: 'https://horizons-cdn.hostinger.com/36f0d002-cbe2-4e07-a974-2fb934ed2aaa/15493b2aaddb92701a01b6ef0e2db10c.jpg', alt: 'Integrantes de ARC en una actividad con aliados ambientales', width: 1176, height: 1568 },
];

export function Impact() {
  return <section className="section impact-section" id="impacto"><div className="page-rail"><div className="impact-heading"><div>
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
              <Sparkles size={14} aria-hidden="true" /> 05 / IMPACTO SOCIAL
            </span>
    <h2>El valor está<br />en las personas.</h2></div><div><p>Detrás de cada material recuperado hay una historia de trabajo, conocimiento y compromiso. Visibilizamos a quienes hacen posible una Colombia más sostenible.</p><a href="#contacto" className="text-link">Súmate a nuestra labor <ArrowUpRight size={19} /></a></div></div><div className="impact-gallery">{images.map((image, i) => <figure key={image.src} className={`impact-image impact-image-${i + 1}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" /><figcaption>{i === 0 ? 'Trabajo en comunidad' : i === 1 ? 'Educación para el futuro' : 'Alianzas que transforman'}</figcaption></figure>)}</div></div></section>;
}
