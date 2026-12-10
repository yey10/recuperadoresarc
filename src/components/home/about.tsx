
import { ArrowUpRight, Sparkles, Target, Compass } from 'lucide-react';

const MISION =
  'Somos una entidad sin ánimo de lucro comprometida con la protección del medio ambiente y la promoción de prácticas sostenibles para el aprovechamiento de los residuos. Desarrollamos actividades de recuperación, recolección, reciclaje y reutilización de materiales, fomentando la conciencia y la educación ambiental en las comunidades. Contribuimos al fortalecimiento y la formalización de la labor de los recicladores y trabajamos por la conservación de los recursos naturales, impulsando el bienestar social y el desarrollo sostenible de la sociedad.';

const VISION =
  'Para el año 2027, la Asociación de Recicladores y recuperadores de Colombia ARC proyecta consolidarse como una entidad referente a nivel local y regional en la gestión de residuos aprovechables, mediante la prestación de servicios de recuperación, recolección y transporte. Asimismo, busca fortalecer la conciencia ambiental a través de campañas de sensibilización, promoviendo prácticas sostenibles que contribuyan a reducir el impacto ambiental, mejorar la calidad de vida de las comunidades y proteger los recursos naturales.';

// Reemplaza esta URL por la ruta pública de tu imagen en GitHub Pages.
const RECICLAJE_IMG_SRC =
  'https://yey10.github.io/ARC/photo-1542601906990-b4d3fb778b09.avif';

export function About() {
  return (
    <section
      className="section about-section py-20 bg-gray-50/50"
      id="quienes-somos"
    >
      <div className="page-rail max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="about-grid grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Columna de fotografía principal */}
          <div className="about-aside lg:col-span-5 w-full space-y-4">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 16px',
                borderRadius: 999,
                background: 'rgba(0, 135, 61, 0.1)',
                border: '1px solid rgba(0, 135, 61, 0.2)',
                color: '#00873d',
                fontWeight: 700,
                fontSize: '0.85rem',
                letterSpacing: '0.06em',
                backdropFilter: 'blur(6px)',
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              01 / QUIÉNES SOMOS
            </span>

            <div className="relative group overflow-hidden rounded-3xl shadow-lg border border-gray-100 aspect-[4/5] w-full bg-gray-100">
              <img
                src="https://yey10.github.io/ARC/about.jpg"
                alt="Asociación de recuperadores de oficio"
                loading="lazy"
                className="about-side-image w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
            </div>
          </div>

          {/* Columna de misión, visión e imagen */}
          <div className="about-copy lg:col-span-7 space-y-6">

            {/* Tarjetas de misión y visión */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2.5 mb-3 text-emerald-600">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                    <Target size={20} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-gray-900">
                    Misión
                  </h2>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {MISION}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2.5 mb-3 text-emerald-600">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                    <Compass size={20} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-gray-900">
                    Visión
                  </h2>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {VISION}
                </p>
              </div>

            </div>

            {/* Imagen alusiva al reciclaje debajo de misión y visión */}
            <div className="w-full overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50 shadow-sm">
              <img
                src={RECICLAJE_IMG_SRC}
                alt="Reciclaje, recuperación y aprovechamiento de materiales"
                loading="lazy"
                className="block w-full h-52 sm:h-64 lg:h-72 object-cover object-center"
              />
            </div>

            {/* Botón de acción */}
            <div className="pt-2">
              <a
                href="#contacto"
                className="text-link inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-medium shadow-sm hover:bg-emerald-700 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Conversemos
                <ArrowUpRight size={19} strokeWidth={2} />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

