import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Route,
  FileText,
  Calendar,
  Maximize2,
  X,
  Truck,
  FileCheck,
  GraduationCap,
  Coins,
  Users,
  HeartHandshake,
  BookOpenCheck,
  Leaf,
  Sprout,
  Earth,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Recycle,
  Package,
  GlassWater,
  Cylinder,
  Wine,
  type LucideIcon,
} from "lucide-react";

interface Macrorruta {
  id: string;
  nombre: string;
  comuna: string;
  frecuencia: string;
  horario: string;
  totalBarrios: number;
  barrios: string[];
  color: string;
}

type MaterialId = "papel" | "plasticos" | "metales" | "vidrios";

interface RegistroMaterial {
  aprovechadas: string;
  rechazo: string;
}

interface PeriodoToneladas {
  mes: string; // ENE, FEB, ...
  materiales: Partial<Record<MaterialId, RegistroMaterial>>;
  total: string; // "Total de toneladas transportadas" tal como lo reporta el informe
}

interface MaterialInfo {
  id: MaterialId;
  nombre: string;
  Icono: LucideIcon;
}

interface Documento {
  id: string;
  titulo: string;
  paginas: number;
  formato: string;
  href: string;
  pdfSrc: string | null;
}

type TipoNorma = "Ley" | "Decreto" | "Resolución";

interface NormaDocumento {
  id: string;
  titulo: string;
  tipo: TipoNorma;
  numero: string;
  anio: string;
  src: string | null;
}

interface Servicio {
  id: string;
  titulo: string;
  descripcion: string;
  color: string;
  icono: ReactNode;
}

interface LaborItem {
  id: string;
  titulo: string;
  descripcion: string;
  icono: ReactNode;
  imagen: string;
  miniatura?: string;
}

interface Factor {
  id: string;
  titulo: string;
  texto: string;
  color: string;
  Icono: LucideIcon;
}

const AZUL = "#0b5a94";
const VERDE = "#00873d";

const SERVICIOS: Servicio[] = [
  {
    id: "recoleccion",
    titulo: "Recolección selectiva",
    descripcion:
      "Para conjuntos residenciales, comercios, colegios y empresas, con rutas y horarios acordados.",
    color: "#00873d",
    icono: <Truck size={30} strokeWidth={2} />,
  },
  {
    id: "certificados",
    titulo: "Certificados de aprovechamiento",
    descripcion:
      "Soporte de las toneladas recuperadas para tu gestión ambiental.",
    color: "#0b5a94",
    icono: <FileCheck size={30} strokeWidth={2} />,
  },
  {
    id: "capacitacion",
    titulo: "Capacitación en separación",
    descripcion:
      "Talleres para que tu equipo o tu comunidad separe bien desde el origen.",
    color: "#d97706",
    icono: <GraduationCap size={30} strokeWidth={2} />,
  },
  {
    id: "compra",
    titulo: "Compra de material aprovechable",
    descripcion:
      "Papel, cartón, plástico y metal.",
    color: "#e10600",
    icono: <Coins size={30} strokeWidth={2} />,
  },
];

const LABOR_SOCIAL: LaborItem[] = [
  {
    id: "recuperadores",
    titulo: "Formalización de recuperadores",
    descripcion:
      "Acompañamos a las personas recicladoras de oficio para que su trabajo sea reconocido y remunerado con dignidad.",
    icono: <Users size={28} strokeWidth={2} />,
    imagen: "https://yey10.github.io/ARC/IMG-20251002-WA0021.jpg",
    miniatura: "https://yey10.github.io/ARC/disposal-1846033_640.jpg",
  },
  {
    id: "educacion",
    titulo: "Educación ambiental",
    descripcion:
      "Jornadas en barrios y colegios para aprender a separar en la fuente y entender el recorrido del material.",
    icono: <GraduationCap size={28} strokeWidth={2} />,
    imagen: "https://yey10.github.io/ARC/b4a18bb5-31f6-44bd-b4b4-1f602f8e0bbf.jpg",
    miniatura: "https://yey10.github.io/ARC/nature-3289812_640.jpg",
  },
  {
    id: "comunidad",
    titulo: "Trabajo con la comunidad",
    descripcion:
      "Espacios de encuentro con vecinos para resolver dudas, recibir sugerencias y mejorar el servicio.",
    icono: <HeartHandshake size={28} strokeWidth={2} />,
    imagen: "https://yey10.github.io/ARC/comunidad.jpeg",
    miniatura: "https://yey10.github.io/ARC/recycle-57136_640.jpg",
  },
];

const MAPA_SRC: string | null = "https://yey10.github.io/ARC/mapa.jpg";

// Imagen alusiva al reciclaje para la sección de toneladas.
// Sube tu imagen al repositorio ARC y pega aquí su URL pública.
const RECICLAJE_IMG_SRC: string | null = "https://yey10.github.io/ARC/giphy.gif";

const MACRORRUTAS: Macrorruta[] = [
  {
    id: "mi1",
    nombre: "Margen izquierda 1",
    comuna: "Comuna 1",
    frecuencia: "Lunes, miércoles y viernes",
    horario: "2:00 a. m. – 2:00 p. m.",
    totalBarrios: 26,
    barrios: [
      "Urbanización La Navarra",
      "Urbanización El Portal 1",
      "La Palma",
      "Rancho Grande",
      "Mi Ranchito",
      "Nuevo Horizonte",
      "El Campano",
      "Casa Finca",
      "Urbanización Caracolí",
      "Urbanización Betancí",
      "Nueva Holanda",
      "El Puente 1",
      "La Rivera",
      "República de Panamá",
      "El Dorado",
      "El Poblado",
      "El Níspero",
      "Los Colores",
      "El Ébano",
      "Villa Nasareth",
      "El Portal 2",
      "Jerusalén",
      "Nueva Esperanza",
      "Vallejo",
      "Leví",
      "Berlín",
    ],
    color: "#10b981",
  },
  {
    id: "mi2",
    nombre: "Margen izquierda 2",
    comuna: "Comuna 2",
    frecuencia: "Lunes, miércoles y viernes",
    horario: "2:00 a. m. – 2:00 p. m.",
    totalBarrios: 20,
    barrios: [
      "Campo Alegre",
      "Casita Nueva",
      "El Amparo",
      "El Bongo",
      "El Rosario",
      "El Tambo",
      "Juan 23",
      "La Alborada",
      "La Esmeralda",
      "La Esperanza 2",
      "Las Viñas",
      "Magdalena",
      "El Minuto de Dios",
      "Río de Enero",
      "El Puente 2",
      "Manuel Antonio Buelvas",
      "Villa Real",
      "Villa Luz",
      "Villa Nueva",
      "Manuel Jiménez",
    ],
    color: "#d97706",
  },
  {
    id: "md1",
    nombre: "Margen derecha 1",
    comuna: "Comuna 5",
    frecuencia: "Martes, jueves y sábados",
    horario: "2:00 a. m. – 2:00 p. m.",
    totalBarrios: 24,
    barrios: [
      "Balboa",
      "Catorce Julio",
      "Chambacú",
      "Chucurubí",
      "El Coliseo",
      "Colón",
      "Costa de Oro",
      "El Centro",
      "El Edén",
      "La Ceiba",
      "La Julia",
      "La Victoria",
      "Los Álamos",
      "Montería Moderno",
      "Nariño",
      "Obrero",
      "Ospina Pérez",
      "Pasatiempo",
      "Pueblo Nuevo",
      "Risaralda",
      "Santa Clara",
      "Tacasuan",
      "Urbanización Lacharme",
      "Urbina",
    ],
    color: "#0284c7",
  },
];

const MATERIALES: MaterialInfo[] = [
  { id: "papel", nombre: "Papel y cartón", Icono: Package },
  { id: "plasticos", nombre: "Plásticos", Icono: GlassWater },
  { id: "metales", nombre: "Metales", Icono: Cylinder },
  { id: "vidrios", nombre: "Vidrios", Icono: Wine },
];
 
const MESES_COMPLETOS: Record<string, string> = {
  ENE: "enero",
  FEB: "febrero",
  MAR: "marzo",
  ABR: "abril",
  MAY: "mayo",
  JUN: "junio",
  JUL: "julio",
  AGO: "agosto",
  SEP: "septiembre",
  OCT: "octubre",
  NOV: "noviembre",
  DIC: "diciembre",
};
 
type Par = [aprovechadas: string, rechazo: string];
 
/* Formatos (van antes de los datos porque los usan al inicializarse) */
const aNumero = (valor: string): number => parseFloat(valor.replace(",", "."));
 
const formatoDecimal = (n: number, decimales = 2): string =>
  n.toLocaleString("es-CO", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });
 
const formatoPct = (n: number): string => formatoDecimal(n, 1);
 
/* Periodo del "Informe de reporte" en Excel (año 2026): solo papel, plásticos y metales.
   Escribe los valores tal como vienen en el Excel (con coma decimal): aquí se redondean
   a 2 decimales para mostrarlos y el total se calcula como aprovechadas + rechazo. */
const periodoInforme = (
  mes: string,
  papel: Par,
  plasticos: Par,
  metales: Par,
): PeriodoToneladas => {
  const pares: Par[] = [papel, plasticos, metales];
  const total = pares.reduce(
    (suma, [aprov, rech]) => suma + aNumero(aprov) + aNumero(rech),
    0,
  );
  const ajustar = ([aprov, rech]: Par): RegistroMaterial => ({
    aprovechadas: formatoDecimal(aNumero(aprov)),
    rechazo: formatoDecimal(aNumero(rech)),
  });
 
  return {
    mes,
    total: formatoDecimal(total),
    materiales: {
      papel: ajustar(papel),
      plasticos: ajustar(plasticos),
      metales: ajustar(metales),
    },
  };
};
 
// Para agregar un mes nuevo, añade otra línea al año que corresponda.
const TONELADAS_POR_ANIO: Record<string, PeriodoToneladas[]> = {
  // Datos del "Informe de reporte" en Excel (enero a julio de 2026)
  "2026": [
    periodoInforme("ENE", ["116,8243", "0,8208"], ["79,7451", "0,6146"], ["9,5333", "0,0504"]),
    periodoInforme("FEB", ["117,1075", "0,8738"], ["79,9391", "0,5678"], ["9,5566", "0,0563"]),
    periodoInforme("MAR", ["116,5986", "0,8393"], ["79,591", "0,5828"], ["9,5144", "0,0779"]),
    periodoInforme("ABR", ["117,0531", "0,829"], ["79,8997", "0,581"], ["9,5511", "0,0571"]),
    periodoInforme("MAY", ["117,5625", "0,8581"], ["80,2477", "0,5543"], ["9,5931", "0,0697"]),
    periodoInforme("JUN", ["117,1505", "0,9453"], ["79,9753", "0,6398"], ["9,5518", "0,0719"]),
    periodoInforme("JUL", ["117,7331", "0,9282"], ["80,3637", "0,5526"], ["9,6071", "0,0659"]),
  ],
};

const ANIOS = Object.keys(TONELADAS_POR_ANIO).sort();



const DOCUMENTOS: Documento[] = [
  {
    id: "reglamento",
    titulo: "CONTRATO DE CONDICIONES UNIFORME (CCU)",
    paginas: 17,
    formato: "PDF",
    href: "https://yey10.github.io/ARC/CCU ARC MONTERIA 2025.pdf",
    pdfSrc: "https://yey10.github.io/ARC/CCU ARC MONTERIA 2025.pdf",
  },

];

const NORMAS: NormaDocumento[] = [
  {
    id: "decreto1381",
    titulo: "Decreto 1381 de 2024",
    tipo: "Decreto",
    numero: "1381",
    anio: "2024",
    src: "https://yey10.github.io/ARC/Decreto-1381-2024.pdf",
  },
  {
    id: "decreto596",
    titulo: "Decreto 596 de 2016",
    tipo: "Decreto",
    numero: "596",
    anio: "2016",
    src: "https://yey10.github.io/ARC/Decreto-596-de-2016.pdf",
  },
  {
    id: "res720",
    titulo: "Resolución CRA 720 de 2015",
    tipo: "Resolución",
    numero: "CRA 720",
    anio: "2015",
    src: "https://yey10.github.io/ARC/RESOLUCION-CRA-720-DE-2015.pdf",
  },
  {
    id: "decreto1713",
    titulo: "Decreto 1713 de 2002",
    tipo: "Decreto",
    numero: "1713",
    anio: "2002",
    src: "https://yey10.github.io/ARC/Decreto-1713-de-2002.pdf",
  },
  {
    id: "ley689",
    titulo: "Ley 689 de 2001",
    tipo: "Ley",
    numero: "689",
    anio: "2001",
    src: "https://yey10.github.io/ARC/LEY-689-DE-2001.pdf",
  },
  {
    id: "ley505",
    titulo: "Ley 505 de 1999",
    tipo: "Ley",
    numero: "505",
    anio: "1999",
    src: "https://yey10.github.io/ARC/LEY-505-DE-1999.pdf",
  },
  {
    id: "ley142-doc",
    titulo: "Ley 142 de 1994",
    tipo: "Ley",
    numero: "142",
    anio: "1994",
    src: "https://yey10.github.io/ARC/LEY-142-DE-1994.pdf",
  },
];

const COLOR_TIPO: Record<TipoNorma, string> = {
  Ley: "#00873d",
  Decreto: "#0b5a94",
  Resolución: "#d97706",
};

const FUENTE_TITULOS = "'Barlow Condensed', 'Arial Narrow', sans-serif";
const ANCHOS_PREVIEW = ["92%", "72%", "88%", "62%", "90%", "70%", "80%"];

/* ---------- Tarifas ---------- */

// ESPACIO PARA EL LOGO: sube el archivo a tu repositorio de GitHub Pages (ARC)
// con este nombre (urbaser.png), o cambia la URL por la de tu imagen. Si la imagen no carga,
// se muestra automáticamente un logotipo de texto.
const LOGO_URBASER_SRC: string | null =
  "https://yey10.github.io/ARC/urbaser.png";

const URL_TARIFAS = "https://urbaser.co/monteria/tarifas/";

const FACTORES: Factor[] = [
  {
    id: "ubicacion",
    titulo: "Ubicación",
    texto:
      "La atención cambia según la zona y la macrorruta en la que te encuentres.",
    color: "#00873d",
    Icono: MapPin,
  },
  {
    id: "material",
    titulo: "Tipo de material",
    texto:
      "Papel, cartón, plástico y metal: cada material tiene sus propias condiciones.",
    color: "#0284c7",
    Icono: Recycle,
  },
  {
    id: "organizacion",
    titulo: "Tu organización",
    texto:
      "Ajustamos la propuesta a las necesidades de cada organización o comunidad.",
    color: "#f59e0b",
    Icono: Users,
  },
];

const card: CSSProperties = {
  background: "#ffffff",
  borderRadius: 20,
  border: "1px solid rgba(0, 135, 61, 0.12)",
  boxShadow:
    "0 10px 30px -5px rgba(0, 135, 61, 0.06), 0 4px 6px -2px rgba(0, 0, 0, 0.02)",
  transition: "transform 0.25s ease, box-shadow 0.25s ease",
};

const label: CSSProperties = {
  display: "block",
  fontSize: "0.8rem",
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  fontWeight: 600,
};
const th: CSSProperties = {
  padding: "16px 20px",
  fontWeight: 600,
  color: "#1b4332",
};
const td: CSSProperties = { padding: "16px 20px", color: "#334155" };

const ESTILOS_EXTRA = `
.norma-tile { transition: all .25s cubic-bezier(0.4, 0, 0.2, 1); }
.norma-tile:hover { transform: translateY(-4px); box-shadow: 0 16px 30px -10px rgba(0, 135, 61, 0.2); border-color: rgba(0, 135, 61, 0.3); }
.norma-tile:focus-visible { outline: 3px solid #00873d; outline-offset: 3px; }
.norma-tile:hover .norma-flecha { background: #00873d; color: #fff; transform: scale(1.05); }

.impact-card {
  position: relative;
  background: linear-gradient(145deg, #ffffff 0%, #f4fbf7 100%);
  border: 1px solid rgba(0, 135, 61, 0.15);
  border-radius: 24px;
  padding: 28px 24px;
  overflow: hidden;
  box-shadow: 0 12px 30px -8px rgba(0, 135, 61, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.impact-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(90deg, #00873d, #10b981);
}
.impact-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px -10px rgba(0, 135, 61, 0.18);
  border-color: rgba(0, 135, 61, 0.35);
}

.pulse-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(0, 135, 61, 0.1);
  color: #00873d;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.85rem;
  letter-spacing: 0.03em;
  border: 1px solid rgba(0, 135, 61, 0.2);
}

/* ----- Impacto ambiental ----- */
.periodo-pill { cursor: pointer; font-family: inherit; font-weight: 700; font-size: 0.95rem; letter-spacing: 0.04em; padding: 8px 20px; border-radius: 999px; border: 2px solid #7ca443; background: #fff; color: #5f8a2c; transition: all .2s ease; }
.periodo-pill:hover { background: #f0f7e6; transform: translateY(-2px); }
.periodo-pill[aria-pressed="true"] { background: #00873d; border-color: #00873d; color: #fff; box-shadow: 0 10px 20px -8px rgba(0, 135, 61, 0.55); }
.periodo-pill:focus-visible { outline: 3px solid #0b5a94; outline-offset: 3px; }
.impacto-panel { animation: impactoFade .35s ease both; }
@keyframes impactoFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

/* ----- Tarifas ----- */
.tarifas-blob { position: absolute; border-radius: 50%; filter: blur(50px); pointer-events: none; animation: tarifasFloat 9s ease-in-out infinite; }
.tarifas-blob-1 { top: -120px; right: -80px; width: 380px; height: 380px; background: rgba(163, 230, 53, 0.38); }
.tarifas-blob-2 { bottom: -150px; left: -100px; width: 440px; height: 440px; background: rgba(45, 212, 191, 0.38); animation-delay: -4s; }
@keyframes tarifasFloat { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(24px, -20px) scale(1.08); } }

.tarifas-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 26px; border-radius: 999px; font-weight: 700; font-size: 0.98rem; text-decoration: none; transition: transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease; }
.tarifas-btn:hover { transform: translateY(-3px); }
.tarifas-btn:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.tarifas-btn-lime { background: #a3e635; color: #0f2e22; box-shadow: 0 14px 26px -10px rgba(163, 230, 53, 0.7); }
.tarifas-btn-lime:hover { background: #bef264; box-shadow: 0 18px 30px -10px rgba(163, 230, 53, 0.9); }
.tarifas-btn-ghost { border: 2px solid rgba(255, 255, 255, 0.75); color: #fff; }
.tarifas-btn-ghost:hover { background: #fff; color: #0b5a94; }
.tarifas-btn-teal { width: 100%; justify-content: center; color: #fff; background: linear-gradient(90deg, #00873d, #14b8a6, #00873d); background-size: 200% 100%; box-shadow: 0 14px 26px -10px rgba(0, 135, 61, 0.6); }
.tarifas-btn-teal:hover { background-position: 100% 0; box-shadow: 0 18px 30px -10px rgba(0, 135, 61, 0.8); }

.tarifas-operador { background: #fff; border-radius: 30px; padding: 32px; box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.35); transition: transform .3s ease, box-shadow .3s ease; }
.tarifas-operador:hover { transform: translateY(-6px); box-shadow: 0 36px 70px -20px rgba(0, 0, 0, 0.45); }

.tarifas-info { background: rgba(255, 255, 255, 0.96); border-radius: 24px; padding: 26px; box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.3); transition: transform .25s ease, box-shadow .25s ease; }
.tarifas-info:hover { transform: translateY(-6px); box-shadow: 0 22px 40px -14px rgba(0, 0, 0, 0.4); }

@media (prefers-reduced-motion: reduce) {
  .norma-tile, .impact-card { transition: none; }
  .norma-tile:hover, .impact-card:hover { transform: none; }
  .tarifas-blob { animation: none; }
  .periodo-pill { transition: none; }
  .periodo-pill:hover { transform: none; }
  .impacto-panel { animation: none; }
  .tarifas-btn, .tarifas-operador, .tarifas-info { transition: none; }
  .tarifas-btn:hover, .tarifas-operador:hover, .tarifas-info:hover { transform: none; }
}
`;

const ESTILOS_RUTAS = `
.rutas-blob { position: absolute; border-radius: 50%; filter: blur(55px); pointer-events: none; animation: rutasFloat 10s ease-in-out infinite; }
.rutas-blob-1 { top: -130px; left: -100px; width: 400px; height: 400px; background: rgba(163, 230, 53, 0.3); }
.rutas-blob-2 { bottom: -160px; right: -110px; width: 460px; height: 460px; background: rgba(20, 184, 166, 0.35); animation-delay: -5s; }
@keyframes rutasFloat { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(24px, -20px) scale(1.08); } }

.rutas-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 26px; border-radius: 999px; font-weight: 700; font-size: 0.98rem; text-decoration: none; transition: transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease; }
.rutas-btn:hover { transform: translateY(-3px); }
.rutas-btn:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.rutas-btn-lime { background: #a3e635; color: #0f2e22; box-shadow: 0 14px 26px -10px rgba(163, 230, 53, 0.7); }
.rutas-btn-lime:hover { background: #bef264; box-shadow: 0 18px 30px -10px rgba(163, 230, 53, 0.9); }
.rutas-btn-ghost { border: 2px solid rgba(255, 255, 255, 0.75); color: #fff; }
.rutas-btn-ghost:hover { background: #fff; color: #0b5a94; }

.rutas-item { transition: transform .25s ease, background-color .25s ease, box-shadow .25s ease; }
.rutas-item:hover { transform: translateY(-4px); background: rgba(255, 255, 255, 0.22); box-shadow: 0 18px 30px -16px rgba(0, 0, 0, 0.45); }

.rutas-chip { transition: transform .2s ease, background-color .2s ease; }
.rutas-chip:hover { transform: translateY(-2px); background: rgba(255, 255, 255, 0.2); }

@media (prefers-reduced-motion: reduce) {
  .rutas-blob { animation: none; }
  .rutas-btn, .rutas-item, .rutas-chip { transition: none; }
  .rutas-btn:hover, .rutas-item:hover, .rutas-chip:hover { transform: none; }
}
`;

const DATOS_RUTAS = [
  { id: 'zona', Icono: MapPin, titulo: 'Zona principal', texto: 'Montería, Córdoba' },
  { id: 'cobertura', Icono: Route, titulo: 'Cobertura', texto: 'Atención y alianzas de alcance nacional' },
  { id: 'frecuencias', Icono: Clock3, titulo: 'Frecuencias', texto: 'Consulta la disponibilidad para tu sector' },
];

function RutasFrecuencias() {
  return (
    <section
      className="routes-section"
      id="rutas"
      aria-labelledby="rutas-titulo"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '5.5rem 0',
        color: '#fff',
        background: 'linear-gradient(135deg, #0b5a94 0%, #00873d 60%, #14b8a6 100%)',
      }}
    >
      <style>{ESTILOS_RUTAS}</style>
      <span className="rutas-blob rutas-blob-1" aria-hidden="true" />
      <span className="rutas-blob rutas-blob-2" aria-hidden="true" />

      <div className="page-rail" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
          {/* Texto principal */}
          <div>
            <span
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.06em', backdropFilter: 'blur(6px)' }}
            >
              <Sparkles size={14} aria-hidden="true" /> 03 / RUTAS Y FRECUENCIAS
            </span>

            <h2
              id="rutas-titulo"
              style={{ margin: '18px 0 16px', fontFamily: FUENTE_TITULOS, fontSize: 'clamp(2.6rem, 5vw, 4rem)', lineHeight: 1.03, fontWeight: 700, color: '#fff' }}
            >
              Estamos donde
              <br />
              <span style={{ color: '#d9f99d' }}>el cambio sucede.</span>
            </h2>

            <p style={{ margin: 0, maxWidth: 560, fontSize: '1.1rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.92)' }}>
              Coordinamos la recolección de materiales aprovechables en Montería y desarrollamos articulaciones con comunidades y aliados en otras zonas del país.
            </p>

            <div style={{ display: 'flex', gap: 16, marginTop: 30, flexWrap: 'wrap' }}>
              <a className="rutas-btn rutas-btn-lime" href="#macrorrutas">
                Consulta tu zona <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="rutas-btn rutas-btn-ghost" href="#macrorrutas">
                Ver horarios por comuna <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Panel de datos clave */}
          <div
            style={{ padding: 'clamp(20px, 3vw, 30px)', borderRadius: 30, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(12px)', boxShadow: '0 30px 60px -24px rgba(0,0,0,0.45)' }}
          >
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {DATOS_RUTAS.map(({ id, Icono, titulo, texto }) => (
                <li
                  key={id}
                  className="rutas-item"
                  style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 18px', borderRadius: 20, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.22)' }}
                >
                  <span
                    aria-hidden="true"
                    style={{ width: 52, height: 52, borderRadius: 16, background: 'rgba(163, 230, 53, 0.25)', color: '#d9f99d', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                  >
                    <Icono size={26} />
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column' }}>
                    <strong style={{ fontFamily: FUENTE_TITULOS, fontSize: '1.45rem', fontWeight: 700, lineHeight: 1.1 }}>{titulo}</strong>
                    <small style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.88)' }}>{texto}</small>
                  </span>
                </li>
              ))}
            </ul>

            {/* Resumen de macrorrutas (sale de MACRORRUTAS) */}
            <div style={{ marginTop: 20 }}>
              <span style={{ display: 'block', marginBottom: 10, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#d9f99d' }}>
                Macrorrutas en Montería
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {MACRORRUTAS.map((r) => (
                  <span
                    key={r.id}
                    className="rutas-chip"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', fontSize: '0.85rem', fontWeight: 600 }}
                  >
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: r.color, boxShadow: '0 0 0 2px rgba(255,255,255,0.6)' }} aria-hidden="true" />
                    {r.comuna}
                    <Calendar size={13} style={{ opacity: 0.8 }} aria-hidden="true" />
                    <span style={{ opacity: 0.9, fontWeight: 500 }}>{r.frecuencia}</span>
                  </span>
                ))}
              </div>
            </div>

            <p style={{ margin: '20px 0 0', fontSize: '0.92rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.88)' }}>
              Las rutas y horarios se coordinan según la zona y el servicio requerido. Escríbenos para recibir información actualizada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortafolioServicios() {
  return (
    <section
      id="portafolio"
      aria-labelledby="portafolio-titulo"
      style={{ padding: "6rem 0", backgroundColor: "#f8fafc", position: "relative", overflow: "hidden" }}
    >
      {/* 2 IMÁGENES A LOS LADOS (Márgenes exteriores) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "25%",
          left: "-25px",
          width: "150px",
          height: "110px",
          borderRadius: "18px",
          overflow: "hidden",
          border: "4px solid #ffffff",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
          transform: "rotate(-6deg)",
          zIndex: 2,
          animation: "floatLeftSide 7s ease-in-out infinite",
          background: "#fff"
        }}
      >
        <img
          src="https://yey10.github.io/ARC/images2.jpg"
          alt="Reciclaje lateral izquierdo"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "25%",
          right: "-25px",
          width: "150px",
          height: "110px",
          borderRadius: "18px",
          overflow: "hidden",
          border: "4px solid #ffffff",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
          transform: "rotate(6deg)",
          zIndex: 2,
          animation: "floatRightSide 8s ease-in-out infinite",
          background: "#fff"
        }}
      >
        <img
          src="https://yey10.github.io/ARC/images2.jpg"
          alt="Reciclaje lateral derecho"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </div>

      {/* Animaciones CSS para los elementos flotantes */}
      <style>{`
        @keyframes floatLeftSide {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-8px) rotate(-3deg); }
        }
        @keyframes floatRightSide {
          0%, 100% { transform: translateY(0px) rotate(6deg); }
          50% { transform: translateY(8px) rotate(3deg); }
        }
      `}</style>

      <div className="page-rail" style={{ position: "relative", zIndex: 3 }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "12px",
            }}
          >
            <span className="pulse-badge">
              <Sparkles size={14} /> PORTAFOLIO DE SERVICIOS
            </span>
          </div>
          <h2
            id="portafolio-titulo"
            style={{
              fontSize: "clamp(2.2rem, 4vw, 2.8rem)",
              margin: "0 0 1rem",
              color: "#0f172a",
              fontFamily: FUENTE_TITULOS,
              letterSpacing: "0.02em",
            }}
          >
            Soluciones integrales para aprovechar mejor los residuos.
          </h2>
          <p
            style={{
              color: "#475569",
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.7,
              fontSize: "1.05rem",
            }}
          >
            Servicios orientados a la recolección, aprovechamiento y educación
            ambiental diseñados para organizaciones, constructoras y comunidades
            comprometidas con el planeta.
          </p>
        </div>

        {/* CONTENEDOR DE TARJETAS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
            position: "relative",
          }}
        >
          {/* 2 IMÁGENES ADENTRO DE LA SECCIÓN (Distribuidas armónicamente en el espacio libre entre tarjetas) */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-28px",
              left: "32%",
              width: "115px",
              height: "85px",
              borderRadius: "14px",
              overflow: "hidden",
              border: "3px solid #ffffff",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              transform: "rotate(4deg)",
              zIndex: 10,
              background: "#fff",
              pointerEvents: "none"
            }}
          >
            <img
              src="https://yey10.github.io/ARC/images3.jpg"
              alt="Detalle interior 1"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>

          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-28px",
              right: "32%",
              width: "115px",
              height: "85px",
              borderRadius: "14px",
              overflow: "hidden",
              border: "3px solid #ffffff",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              transform: "rotate(-4deg)",
              zIndex: 10,
              background: "#fff",
              pointerEvents: "none"
            }}
          >
            <img
              src="https://yey10.github.io/ARC/images3.jpg"
              alt="Detalle interior 2"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>

          {SERVICIOS.map((item) => (
            <article
              key={item.id}
              style={{
                ...card,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              <div style={{ height: 6, background: item.color }} />
              <div
                style={{
                  padding: "30px 24px",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: `${item.color}15`,
                    color: item.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 16px -4px ${item.color}25`,
                  }}
                >
                  {item.icono}
                </div>
                <h3
                  style={{
                    margin: "0 0 12px",
                    color: "#0f172a",
                    fontSize: "1.25rem",
                    lineHeight: 1.3,
                    fontWeight: 700,
                  }}
                >
                  {item.titulo}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#475569",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                    flex: 1,
                  }}
                >
                  {item.descripcion}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


export function LaborSocial() {
  return (
    <section
      id="labor-social"
      aria-labelledby="labor-titulo"
      style={{ padding: "6rem 0", backgroundColor: "#ffffff", position: "relative", overflow: "hidden" }}
    >
      {/* Elementos decorativos flotantes de fondo alusivos al reciclaje */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          left: "3%",
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "rgba(0, 135, 61, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#00873d",
          boxShadow: "0 10px 25px rgba(0, 135, 61, 0.1)",
          animation: "floatSlow 6s ease-in-out infinite",
          zIndex: 1,
        }}
      >
        <Recycle size={26} />
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "15%",
          right: "4%",
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "rgba(11, 90, 148, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#0b5a94",
          boxShadow: "0 10px 25px rgba(11, 90, 148, 0.1)",
          animation: "floatSlow 8s ease-in-out infinite reverse",
          zIndex: 1,
        }}
      >
        <Leaf size={28} />
      </div>

      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(5deg); }
        }
      `}</style>

      <div className="page-rail" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "12px",
            }}
          >
            <span
              className="pulse-badge"
              style={{
                background: "rgba(11, 90, 148, 0.1)",
                color: "#0b5a94",
                borderColor: "rgba(11, 90, 148, 0.2)",
              }}
            >
              <HeartHandshake size={14} /> LABOR SOCIAL Y COMUNITARIA
            </span>
          </div>
          <h2
            id="labor-titulo"
            style={{
              fontSize: "clamp(2.2rem, 4vw, 2.8rem)",
              margin: "0 0 1rem",
              color: "#0f172a",
              fontFamily: FUENTE_TITULOS,
              letterSpacing: "0.02em",
            }}
          >
            Nuestro trabajo también transforma comunidades.
          </h2>
          <p
            style={{
              color: "#475569",
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.7,
              fontSize: "1.05rem",
            }}
          >
            Acciones reales que fortalecen la labor de los recuperadores de
            oficio y promueven una cultura activa de separación en la fuente.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {LABOR_SOCIAL.map((item) => (
            <article
              key={item.id}
              style={{
                ...card,
                overflow: "hidden",
                padding: 0,
                background: "linear-gradient(145deg, #ffffff 0%, #f4f8fb 100%)",
                borderColor: "rgba(11, 90, 148, 0.15)",
              }}
            >
              {/* Imagen Principal */}
              <div
                style={{
                  width: "100%",
                  height: 220,
                  overflow: "hidden",
                  background: "#e2e8f0",
                  position: "relative",
                }}
              >
                <img
                  src={item.imagen}
                  alt={item.titulo}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                {/* ESPACIO PARA MINIATURA FLOTANTE ALUSIVA AL RECICLAJE */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 12,
                    right: 12,
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: "#ffffff",
                    border: "2px solid rgba(0, 135, 61, 0.3)",
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* Puedes colocar aquí item.miniatura si agregas la propiedad a tus objetos, o una imagen estática/icono de respaldo */}
                  {item.miniatura ? (
                    <img 
                      src={item.miniatura} 
                      alt="Miniatura reciclaje" 
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                    />
                  ) : (
                    <Recycle size={22} color="#00873d" />
                  )}
                </div>

                {/* Capa decorativa */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(11,90,148,0.35), transparent 55%)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Contenido */}
              <div style={{ padding: "28px 28px 32px" }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: "rgba(11, 90, 148, 0.1)",
                    color: "#0b5a94",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: "0 8px 16px -4px rgba(11, 90, 148, 0.15)",
                  }}
                >
                  {item.icono}
                </div>

                <h3
                  style={{
                    margin: "0 0 12px",
                    color: "#0f172a",
                    fontSize: "1.25rem",
                    lineHeight: 1.3,
                    fontWeight: 700,
                  }}
                >
                  {item.titulo}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: "#475569",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {item.descripcion}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}



function RutaCard({ ruta }: { ruta: Macrorruta }) {
  const [expandido, setExpandido] = useState<boolean>(false);
  const hayMas = ruta.barrios.length > 6;
  const visibles = expandido ? ruta.barrios : ruta.barrios.slice(0, 6);

  return (
    <article style={{ ...card, overflow: "hidden" }}>
      <div
        style={{
          background: `linear-gradient(135deg, ${ruta.color}, #0f172a)`,
          color: "#fff",
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div>
          <span
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "0.7rem",
              opacity: 0.85,
              fontWeight: 700,
            }}
          >
            Macro ruta
          </span>
          <h3
            style={{
              margin: "2px 0 0",
              fontSize: "1.35rem",
              textTransform: "uppercase",
              fontFamily: FUENTE_TITULOS,
              letterSpacing: "0.03em",
            }}
          >
            {ruta.nombre}
          </h3>
        </div>
        <span
          style={{
            background: "rgba(255,255,255,0.2)",
            padding: "6px 12px",
            borderRadius: 20,
            fontSize: "0.8rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
            backdropFilter: "blur(4px)",
          }}
        >
          {ruta.comuna}
        </span>
      </div>

      <div style={{ padding: 24 }}>
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 16,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              background: `${ruta.color}15`,
              padding: 8,
              borderRadius: 10,
              color: ruta.color,
            }}
          >
            <Calendar size={18} aria-hidden="true" />
          </div>
          <div>
            <strong style={label}>Frecuencia</strong>
            <span
              style={{ color: "#0f172a", fontWeight: 600, fontSize: "0.95rem" }}
            >
              {ruta.frecuencia}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 20,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              background: `${ruta.color}15`,
              padding: 8,
              borderRadius: 10,
              color: ruta.color,
            }}
          >
            <Clock3 size={18} aria-hidden="true" />
          </div>
          <div>
            <strong style={label}>Horario</strong>
            <span
              style={{ color: "#0f172a", fontWeight: 700, fontSize: "1.05rem" }}
            >
              {ruta.horario}
            </span>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 16 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <strong style={label}>Barrios cubiertos</strong>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                background: "#f1f5f9",
                padding: "2px 8px",
                borderRadius: 6,
                color: "#475569",
              }}
            >
              {ruta.totalBarrios} total
            </span>
          </div>
          {ruta.barrios.length > 0 ? (
            <p
              style={{
                fontSize: "0.9rem",
                color: "#475569",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              {visibles.join(", ")}
              {!expandido && hayMas ? "…" : ""}
            </p>
          ) : (
            <p style={{ fontSize: "0.9rem", color: "#94a3b8", margin: 0 }}>
              Listado de barrios próximamente.
            </p>
          )}
          {hayMas && (
            <button
              type="button"
              onClick={() => setExpandido((v) => !v)}
              aria-expanded={expandido}
              style={{
                background: "none",
                border: 0,
                padding: 0,
                marginTop: 10,
                color: "#00873d",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {expandido
                ? "Ver menos barrios"
                : `Ver todos (${ruta.barrios.length})`}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function MapaPlaceholder() {
  return MAPA_SRC ? (
    <img
      src={MAPA_SRC}
      alt="Plano de macrorrutas de recolección en Montería, Córdoba"
      style={{ width: "100%", height: "100%", objectFit: "contain" }}
    />
  ) : (
    <div style={{ textAlign: "center", color: "#64748b" }}>
      <MapPin
        size={48}
        style={{ opacity: 0.5, marginBottom: 8 }}
        aria-hidden="true"
      />
      <p style={{ margin: 0, fontWeight: 600 }}>Plano de macrorrutas</p>
      <small style={{ color: "#94a3b8" }}>Montería, Córdoba</small>
    </div>
  );
}

function useModalBehavior(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
}

function MapaModal({ onClose }: { onClose: () => void }) {
  useModalBehavior(onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Plano de macrorrutas ampliado"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(6px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          background: "#ffffff",
          borderRadius: 20,
          width: "min(1000px, 100%)",
          height: "min(85vh, 750px)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#f8fafc",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "1.1rem",
                color: "#0f172a",
                fontWeight: 700,
              }}
            >
              Plano detallado de macrorrutas
            </h3>
            <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
              Montería, Córdoba
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            style={{
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              borderRadius: 10,
              padding: 8,
              cursor: "pointer",
              display: "flex",
              color: "#334155",
              transition: "background 0.2s",
            }}
          >
            <X size={18} />
          </button>
        </div>
        <div
          style={{
            flex: 1,
            background: "#f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "auto",
            padding: 16,
          }}
        >
          <MapaPlaceholder />
        </div>
      </div>
    </div>
  );
}

function DocumentoModal({
  norma,
  onClose,
}: {
  norma: NormaDocumento;
  onClose: () => void;
}) {
  useModalBehavior(onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={norma.titulo}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(6px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#ffffff",
          borderRadius: 24,
          width: "min(1000px, 100%)",
          height: "min(90vh, 850px)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            padding: "18px 24px",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: COLOR_TIPO[norma.tipo],
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {norma.tipo} · Año {norma.anio}
            </span>
            <h3
              style={{
                margin: "2px 0 0",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "#0f172a",
              }}
            >
              {norma.titulo}
            </h3>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {norma.src && (
              <a
                href={norma.src}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  border: "1px solid #cbd5e1",
                  borderRadius: 10,
                  padding: "8px 16px",
                  fontSize: "0.85rem",
                  color: "#334155",
                  background: "#ffffff",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                Abrir externamente <ArrowUpRight size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              style={{
                background: "#ffffff",
                border: "1px solid #cbd5e1",
                borderRadius: 10,
                padding: 8,
                cursor: "pointer",
                display: "flex",
                color: "#334155",
              }}
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div
          style={{
            flex: 1,
            background: "#f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {norma.src ? (
            <iframe
              src={`${norma.src}#view=FitH`}
              title={norma.titulo}
              style={{ width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <div style={{ textAlign: "center", color: "#64748b", padding: 20 }}>
              <FileText
                size={48}
                style={{ opacity: 0.5, marginBottom: 12 }}
                aria-hidden="true"
              />
              <p style={{ margin: 0, fontWeight: 600, fontSize: "1.05rem" }}>
                Este documento estará disponible próximamente.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NormativaPanel({
  onSelect,
}: {
  onSelect: (n: NormaDocumento) => void;
}) {
  return (
    <div
      style={{
        marginTop: 50,
        background: "linear-gradient(135deg, #0b5a94 0%, #00873d 100%)",
        borderRadius: 32,
        padding: "clamp(32px, 5vw, 56px)",
        boxShadow: "0 25px 50px -12px rgba(0, 135, 61, 0.25)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backdropFilter: "blur(6px)",
          }}
        >
          <BookOpenCheck size={30} />
        </span>
        <div>
          <span
            style={{
              fontSize: "0.8rem",
              color: "#e2e8f0",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            Marco Legal
          </span>
          <h3
            style={{
              margin: 0,
              fontFamily: FUENTE_TITULOS,
              color: "#fff",
              fontSize: "clamp(2rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
            }}
          >
            Normativa aplicable al servicio
          </h3>
        </div>
      </div>
      <p
        style={{
          margin: "0 0 36px",
          color: "rgba(255,255,255,0.9)",
          fontSize: "1.1rem",
          lineHeight: 1.6,
          maxWidth: 640,
        }}
      >
        Leyes, decretos y resoluciones vigentes que regulan el aprovechamiento
        de residuos. Elige cualquier documento para leerlo de forma interactiva
        aquí mismo.
      </p>
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16,
        }}
      >
        {NORMAS.map((n) => (
          <li key={n.id} style={{ display: "flex" }}>
            <button
              type="button"
              className="norma-tile"
              onClick={() => onSelect(n)}
              aria-haspopup="dialog"
              aria-label={`Abrir ${n.titulo}`}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                textAlign: "left",
                cursor: "pointer",
                background: "#fff",
                border: 0,
                borderLeft: `6px solid ${COLOR_TIPO[n.tipo]}`,
                borderRadius: 18,
                padding: "20px 20px 20px 22px",
                boxShadow: "0 10px 25px -10px rgba(0,0,0,0.15)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: COLOR_TIPO[n.tipo],
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {n.tipo}
                </span>
                <span
                  style={{
                    fontFamily: FUENTE_TITULOS,
                    color: "#0f172a",
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "0.02em",
                  }}
                >
                  {n.numero}
                </span>
                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "#64748b",
                    fontWeight: 500,
                  }}
                >
                  Año {n.anio}
                </span>
              </span>
              <span
                className="norma-flecha"
                aria-hidden="true"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "#f1f5f9",
                  color: "#0b5a94",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all .2s ease",
                }}
              >
                <FileText size={20} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          marginTop: 32,
          color: "#fff",
          fontSize: "0.9rem",
          fontWeight: 600,
          background: "rgba(0,0,0,0.15)",
          padding: "16px 24px",
          borderRadius: 16,
          backdropFilter: "blur(6px)",
        }}
        aria-hidden="true"
      >
        <span style={{ opacity: 0.9 }}>Tipos de norma:</span>
        {(Object.keys(COLOR_TIPO) as TipoNorma[]).map((tipo) => (
          <span
            key={tipo}
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            <span
              style={{
                width: 24,
                height: 6,
                borderRadius: 3,
                background: COLOR_TIPO[tipo],
              }}
            />
            {tipo}
          </span>
        ))}
      </div>
    </div>
  );
}

function DocumentoCard({ doc }: { doc: Documento }) {
  return (
    <article
      style={{
        background: "#ffffff",
        border: "1px solid rgba(11, 90, 148, 0.15)",
        borderRadius: 24,
        boxShadow: "0 12px 30px -8px rgba(11, 90, 148, 0.08)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header
        style={{
          background: "linear-gradient(135deg, #f0f7fc 100%, #e1eff9 0%)",
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          borderBottom: "1px solid rgba(11, 90, 148, 0.1)",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "1.05rem",
            fontWeight: 700,
            color: "#0b3a5b",
            fontFamily: FUENTE_TITULOS,
            letterSpacing: "0.02em",
          }}
        >
          {doc.titulo}
        </h3>
        <span
          style={{
            fontSize: "0.8rem",
            color: "#0b5a94",
            whiteSpace: "nowrap",
            fontWeight: 700,
            background: "#ffffff",
            padding: "4px 10px",
            borderRadius: 12,
            boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
          }}
        >
          {doc.paginas} págs
        </span>
      </header>

      <div
        style={{
          padding: "24px 20px",
          display: "flex",
          justifyContent: "center",
          flex: 1,
          background: "#fafbfc",
        }}
      >
        {doc.pdfSrc ? (
          <iframe
            src={`${doc.pdfSrc}#toolbar=0&navpanes=0&view=FitH`}
            title={`Vista previa: ${doc.titulo}`}
            loading="lazy"
            style={{
              width: "100%",
              maxWidth: 420,
              height: 360,
              border: "1px solid #cbd5e1",
              borderRadius: 16,
              background: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{
              width: "100%",
              maxWidth: 290,
              background: "#fff",
              border: "1px solid #cbd5e1",
              borderRadius: 16,
              padding: "24px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                marginBottom: 20,
              }}
            >
              <FileText
                size={20}
                color="#0b5a94"
                style={{ marginTop: 2, flexShrink: 0 }}
              />
              <strong
                style={{
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "1.15rem",
                  lineHeight: 1.3,
                  color: "#0b5a94",
                }}
              >
                {doc.titulo}
              </strong>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {ANCHOS_PREVIEW.map((w, i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    height: 6,
                    width: w,
                    borderRadius: 3,
                    background: "#f1f5f9",
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <footer
        style={{
          borderTop: "1px solid #f1f5f9",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#ffffff",
        }}
      >
        <span
          style={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600 }}
        >
          Formato {doc.formato}
        </span>
        <a
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir documento: ${doc.titulo}`}
          style={{
            border: "1px solid #cbd5e1",
            borderRadius: 999,
            padding: "8px 18px",
            fontSize: "0.85rem",
            color: "#0b5a94",
            background: "#ffffff",
            textDecoration: "none",
            fontWeight: 700,
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          Abrir documento <ArrowUpRight size={15} />
        </a>
      </footer>
    </article>
  );
}

/* Impacto ambiental: toneladas por año y por mes */
function ImpactoAmbiental() {
  const ultimoAnio = ANIOS[ANIOS.length - 1];
  const [anio, setAnio] = useState<string>(ultimoAnio);
  const [mes, setMes] = useState<string>(() => {
    const lista = TONELADAS_POR_ANIO[ultimoAnio];
    return lista[lista.length - 1].mes;
  });

  const periodos = TONELADAS_POR_ANIO[anio];
  const actual =
    periodos.find((p) => p.mes === mes) ?? periodos[periodos.length - 1];

  const elegirAnio = (a: string) => {
    setAnio(a);
    const lista = TONELADAS_POR_ANIO[a];
    setMes(lista[lista.length - 1].mes);
  };

  return (
    <section
      className="tonnage-section"
      id="reporte-toneladas"
      style={{
        padding: "6rem 0",
        background: "linear-gradient(180deg, #f8fafc 0%, #edf7f2 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "400px",
          height: "400px",
          background: "rgba(0, 135, 61, 0.05)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "400px",
          height: "400px",
          background: "rgba(11, 90, 148, 0.04)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />

      <div
        className="page-rail"
        style={{ textAlign: "center", position: "relative", zIndex: 1 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "16px",
          }}
        >
          <span className="pulse-badge">
            <Leaf size={15} /> IMPACTO AMBIENTAL VIVO
          </span>
        </div>

        <h2
          style={{
            fontSize: "clamp(2.4rem, 4.5vw, 3.2rem)",
            margin: "0 0 1rem",
            color: "#0f172a",
            fontFamily: FUENTE_TITULOS,
            letterSpacing: "0.02em",
            lineHeight: 1.15,
          }}
        >
          Toneladas que se convierten en vida y futuro
        </h2>
        <p
          style={{
            color: "#475569",
            maxWidth: 700,
            margin: "0 auto 2.5rem",
            fontSize: "1.1rem",
            lineHeight: 1.7,
          }}
        >
          Cada kilogramo recuperado representa un respiro para nuestros
          ecosistemas en Montería. Elige el año y el mes para conocer el balance
          del material aprovechado frente al rechazo.
        </p>

        {/* Espacio visual para una imagen alusiva al reciclaje.
            Para mostrar una imagen real, asigna su URL pública a RECICLAJE_IMG_SRC. */}
        <div
          style={{
            width: "60%",
            maxWidth: 980,
            margin: "0 auto 2.5rem",
            minHeight: 220,
            height: "clamp(220px, 32vw, 390px)",
            borderRadius: 28,
            overflow: "hidden",
            position: "relative",
            background: "linear-gradient(135deg, #e0f2e8 0%, #dbeafe 100%)",
            border: "1px solid rgba(0, 135, 61, 0.18)",
            boxShadow: "0 18px 40px -20px rgba(0, 80, 45, 0.28)",
          }}
        >
          {RECICLAJE_IMG_SRC ? (
            <img
              src={RECICLAJE_IMG_SRC}
              alt="Reciclaje y aprovechamiento responsable de residuos"
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                minHeight: 220,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: 24,
                boxSizing: "border-box",
                color: "#087443",
              }}
            >
              <Recycle size={54} strokeWidth={1.6} aria-hidden="true" />
              <strong
                style={{
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  lineHeight: 1.2,
                }}
              >
                Imagen alusiva al reciclaje
              </strong>
              <span style={{ maxWidth: 520, fontSize: "0.95rem", lineHeight: 1.5 }}>
                Espacio reservado para una fotografía de reciclaje, separación de residuos o aprovechamiento de materiales.
              </span>
            </div>
          )}
        </div>

        {/* Selector de año */}
        <div
          role="group"
          aria-label="Año"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginBottom: 16,
            flexWrap: "wrap",
          }}
        >
          {ANIOS.map((a) => (
            <button
              key={a}
              type="button"
              className="periodo-pill"
              aria-pressed={a === anio}
              onClick={() => elegirAnio(a)}
            >
              {a}
            </button>
          ))}
        </div>

        {/* Selector de mes */}
        <div
          role="group"
          aria-label={`Meses de ${anio}`}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginBottom: "3rem",
            flexWrap: "wrap",
          }}
        >
          {periodos.map((p) => (
            <button
              key={p.mes}
              type="button"
              className="periodo-pill"
              aria-pressed={p.mes === actual.mes}
              aria-label={`${MESES_COMPLETOS[p.mes] ?? p.mes} de ${anio}`}
              onClick={() => setMes(p.mes)}
            >
              {p.mes}
            </button>
          ))}
        </div>

        {/* Contenido del periodo elegido */}
        <div key={`${anio}-${actual.mes}`} className="impacto-panel">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px",
              textAlign: "left",
            }}
          >
            {MATERIALES.map(({ id, nombre, Icono }) => {
              const dato = actual.materiales[id];
              if (!dato) return null;
              const aprov = aNumero(dato.aprovechadas);
              const rech = aNumero(dato.rechazo);
              const pct = (aprov / (aprov + rech)) * 100;

              return (
                <div key={id} className="impact-card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "18px",
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: "rgba(0, 135, 61, 0.12)",
                        color: "#00873d",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 16px -4px rgba(0, 135, 61, 0.2)",
                      }}
                    >
                      <Icono size={28} strokeWidth={2} aria-hidden="true" />
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#00873d",
                        background: "rgba(0, 135, 61, 0.1)",
                        padding: "4px 10px",
                        borderRadius: 20,
                      }}
                    >
                      <TrendingUp size={12} aria-hidden="true" />{" "}
                      {formatoPct(pct)} % aprovechado
                    </span>
                  </div>

                  <h3
                    style={{
                      margin: "0 0 12px",
                      color: "#0f172a",
                      fontSize: "1.3rem",
                      fontFamily: FUENTE_TITULOS,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {nombre}
                  </h3>

                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: 16,
                      padding: "16px 18px",
                      border: "1px solid rgba(0, 135, 61, 0.15)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.85rem",
                          color: "#64748b",
                          fontWeight: 600,
                        }}
                      >
                        Aprovechadas
                      </span>
                      <span
                        style={{
                          fontSize: "1.35rem",
                          fontWeight: 800,
                          color: "#00873d",
                          fontFamily: FUENTE_TITULOS,
                          letterSpacing: "0.02em",
                        }}
                      >
                        {dato.aprovechadas} T
                      </span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: "8px",
                        background: "#e2e8f0",
                        borderRadius: 4,
                        overflow: "hidden",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: `${pct}%`,
                          height: "100%",
                          background:
                            "linear-gradient(90deg, #00873d, #10b981)",
                          borderRadius: 4,
                          transition: "width .4s ease",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderTop: "1px solid #f1f5f9",
                        paddingTop: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color: "#64748b",
                          fontWeight: 600,
                        }}
                      >
                        Material de rechazo
                      </span>
                      <span
                        style={{
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          color: "#dc2626",
                          background: "rgba(220, 38, 38, 0.08)",
                          padding: "2px 8px",
                          borderRadius: 6,
                        }}
                      >
                        {dato.rechazo} T
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total transportado */}
          <div
            style={{
              marginTop: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              flexWrap: "wrap",
              background: "linear-gradient(135deg, #00873d 0%, #0b5a94 100%)",
              borderRadius: 28,
              padding: "clamp(24px, 4vw, 36px)",
              boxShadow: "0 25px 50px -16px rgba(0, 135, 61, 0.45)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 72,
                height: 72,
                borderRadius: 22,
                background: "rgba(255,255,255,0.2)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(6px)",
              }}
            >
              <Truck size={36} />
            </span>
            <div style={{ textAlign: "left" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Total de toneladas transportadas ·{" "}
                {MESES_COMPLETOS[actual.mes] ?? actual.mes} {anio}
              </span>
              <span
                style={{
                  display: "block",
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "clamp(3rem, 7vw, 4.6rem)",
                  fontWeight: 800,
                  lineHeight: 1,
                  color: "#fff",
                }}
              >
                {actual.total}{" "}
                <span
                  style={{
                    fontSize: "0.45em",
                    fontWeight: 700,
                    color: "#d9f99d",
                  }}
                >
                  T
                </span>
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "3.5rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            background: "#ffffff",
            padding: "16px 28px",
            borderRadius: 20,
            boxShadow: "0 10px 30px -5px rgba(0, 135, 61, 0.1)",
            border: "1px solid rgba(0, 135, 61, 0.15)",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "rgba(0, 135, 61, 0.1)",
              color: "#00873d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ShieldCheck size={22} />
          </div>
          <div style={{ textAlign: "left" }}>
            <h4
              style={{
                margin: 0,
                fontSize: "1rem",
                color: "#0f172a",
                fontWeight: 700,
              }}
            >
              Compromiso verificado con el medio ambiente
            </h4>
            <p
              style={{
                margin: "2px 0 0",
                fontSize: "0.85rem",
                color: "#64748b",
              }}
            >
              Datos consolidados bajo estrictos estándares de trazabilidad y
              gestión ambiental.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Logo de Urbaser con espacio reservado y respaldo de texto */
function LogoUrbaser() {
  const [fallo, setFallo] = useState<boolean>(false);

  if (LOGO_URBASER_SRC && !fallo) {
    return (
      <img
        src={LOGO_URBASER_SRC}
        alt="Urbaser"
        onError={() => setFallo(true)}
        style={{ maxWidth: "100%", maxHeight: 84, objectFit: "contain" }}
      />
    );
  }

  return (
    <span
      style={{
        fontFamily: FUENTE_TITULOS,
        fontSize: "2.6rem",
        fontWeight: 800,
        letterSpacing: "0.02em",
        color: "#0f172a",
        textTransform: "lowercase",
      }}
    >
      urbaser
    </span>
  );
}

function Tarifas() {
  return (
    <section
      className="tarifas-section"
      id="tarifas"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "5.5rem 0",
        background:
          "linear-gradient(135deg, #0b5a94 0%, #00873d 60%, #14b8a6 100%)",
      }}
    >
      <span className="tarifas-blob tarifas-blob-1" aria-hidden="true" />
      <span className="tarifas-blob tarifas-blob-2" aria-hidden="true" />

      <div className="page-rail" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Texto principal */}
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.18)",
                border: "1px solid rgba(255,255,255,0.35)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.06em",
                backdropFilter: "blur(6px)",
              }}
            >
              <Sparkles size={14} aria-hidden="true" /> 04 / TARIFAS
            </span>

            <h2
              style={{
                margin: "18px 0 16px",
                fontFamily: FUENTE_TITULOS,
                fontSize: "clamp(2.6rem, 5vw, 4rem)",
                lineHeight: 1.03,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              Información clara,
              <br />
              <span style={{ color: "#d9f99d" }}>soluciones a tu medida.</span>
            </h2>

            <p
              style={{
                margin: 0,
                maxWidth: 560,
                fontSize: "1.1rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.92)",
              }}
            >
              Las condiciones de atención pueden variar según la ubicación, el
              tipo de material y las necesidades de cada organización o
              comunidad. Conoce el marco tarifario aplicable o consulta los
              detalles normativos directamente con los operadores aliados en la
              región.
            </p>

            <div
              style={{
                display: "flex",
                gap: 16,
                marginTop: 30,
                flexWrap: "wrap",
              }}
            >
              <a
                className="tarifas-btn tarifas-btn-lime"
                href={URL_TARIFAS}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={18} aria-hidden="true" /> Ver tarifas Urbaser
                Montería <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="tarifas-btn tarifas-btn-ghost" href="#contacto">
                Solicitar información personalizada{" "}
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Tarjeta del operador aliado con espacio para el logo */}
          <aside className="tarifas-operador" aria-label="Operador aliado">
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#0d9488",
              }}
            >
              Operador aliado en la región
            </span>

            <div
              style={{
                margin: "16px 0 20px",
                minHeight: 110,
                borderRadius: 20,
                background: "linear-gradient(135deg, #f0fdfa 0%, #ecfdf5 100%)",
                border: "1px dashed #99f6e4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
              }}
            >
              <LogoUrbaser />
            </div>

            <h3
              style={{
                margin: "0 0 8px",
                fontFamily: FUENTE_TITULOS,
                fontSize: "1.9rem",
                fontWeight: 700,
                color: "#0f172a",
                lineHeight: 1.1,
              }}
            >
              Urbaser Montería
            </h3>
            <p
              style={{
                margin: "0 0 22px",
                fontSize: "0.98rem",
                lineHeight: 1.6,
                color: "#475569",
              }}
            >
              Consulta el marco tarifario aplicable y los detalles normativos
              directamente con el operador.
            </p>

            <a
              className="tarifas-btn tarifas-btn-teal"
              href={URL_TARIFAS}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ir a las tarifas <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </aside>
        </div>

        {/* De qué depende la atención */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
            marginTop: 56,
          }}
        >
          {FACTORES.map(({ id, titulo, texto, color, Icono }) => (
            <article
              key={id}
              className="tarifas-info"
              style={{ borderTop: `5px solid ${color}` }}
            >
              <span
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  background: `${color}22`,
                  color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                <Icono size={26} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                {titulo}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.96rem",
                  lineHeight: 1.6,
                  color: "#475569",
                }}
              >
                {texto}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RoutesAndRates() {
  const [mapaAbierto, setMapaAbierto] = useState<boolean>(false);
  const [normaAbierta, setNormaAbierta] = useState<NormaDocumento | null>(null);

  return (
    <>
      <style>{ESTILOS_EXTRA}</style>

      <PortafolioServicios />
      <LaborSocial />

      <RutasFrecuencias />


      <section
        className="macroroutes-section"
        id="macrorrutas"
        style={{ padding: "5rem 0" }}
      >
        <div className="page-rail">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "12px",
              }}
            >
              <span className="pulse-badge">
                <MapPin size={14} /> MACRORRUTAS EN MONTERÍA
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(2.2rem, 4vw, 2.8rem)",
                margin: "0 0 1rem",
                color: "#0f172a",
                fontFamily: FUENTE_TITULOS,
                letterSpacing: "0.02em",
              }}
            >
              Horarios y frecuencias por comuna
            </h2>
            <p
              style={{
                color: "#475569",
                maxWidth: 650,
                margin: "0 auto",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}
            >
              Rutas estratégicas diseñadas para optimizar la recolección de
              materiales aprovechables por sectores y comunas.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 30,
              alignItems: "start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {MACRORRUTAS.map((r) => (
                <RutaCard key={r.id} ruta={r} />
              ))}
            </div>

            <div style={{ ...card, padding: 24, background: "#ffffff" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                  gap: 10,
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "1.2rem",
                      color: "#0f172a",
                      fontWeight: 700,
                      fontFamily: FUENTE_TITULOS,
                      letterSpacing: "0.02em",
                    }}
                  >
                    Plano de macrorruta
                  </h3>
                  <small style={{ color: "#64748b" }}>
                    Área de prestación · Montería, Córdoba
                  </small>
                </div>
                <button
                  type="button"
                  onClick={() => setMapaAbierto(true)}
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #cbd5e1",
                    padding: "8px 16px",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "#0b5a94",
                    whiteSpace: "nowrap",
                    transition: "all 0.2s",
                  }}
                >
                  <Maximize2 size={15} aria-hidden="true" /> Ampliar mapa
                </button>
              </div>

              <div
                style={{
                  background: "#f1f5f9",
                  borderRadius: 16,
                  height: 340,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02)",
                }}
              >
                <MapaPlaceholder />
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                {MACRORRUTAS.map((r) => (
                  <span
                    key={r.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: "0.8rem",
                      background: "#f8fafc",
                      padding: "6px 12px",
                      borderRadius: 20,
                      border: "1px solid #e2e8f0",
                      fontWeight: 600,
                      color: "#334155",
                    }}
                  >
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: r.color,
                      }}
                      aria-hidden="true"
                    />
                    {r.nombre} · {r.comuna}
                  </span>
                ))}
              </div>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#64748b",
                  marginTop: 14,
                  marginBottom: 0,
                  lineHeight: 1.5,
                }}
              >
                El plano muestra las macrorrutas activas para residuos
                aprovechables. Toca “Ampliar mapa” para ver los detalles
                completos.
              </p>
            </div>
          </div>

          <div
            style={{
              ...card,
              marginTop: 40,
              overflow: "hidden",
              background: "#ffffff",
            }}
          >
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                  fontSize: "0.95rem",
                }}
              >
                <caption
                  style={{
                    background:
                      "linear-gradient(135deg, #f0f7fc 100%, #e1eff9 0%)",
                    padding: "18px 24px",
                    borderBottom: "1px solid rgba(11, 90, 148, 0.1)",
                    textAlign: "left",
                    color: "#0b3a5b",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    fontFamily: FUENTE_TITULOS,
                    letterSpacing: "0.02em",
                  }}
                >
                  Tabla 1. Frecuencias y horarios para la prestación de la
                  actividad de aprovechamiento
                </caption>
                <thead>
                  <tr
                    style={{
                      borderBottom: "2px solid #e2e8f0",
                      background: "#f8fafc",
                    }}
                  >
                    <th scope="col" style={th}>
                      MACRORRUTA
                    </th>
                    <th scope="col" style={th}>
                      COMUNA
                    </th>
                    <th scope="col" style={th}>
                      FRECUENCIA
                    </th>
                    <th scope="col" style={th}>
                      HORARIO
                    </th>
                    <th scope="col" style={th}>
                      BARRIOS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MACRORRUTAS.map((r, i) => (
                    <tr
                      key={r.id}
                      style={{
                        borderBottom:
                          i < MACRORRUTAS.length - 1
                            ? "1px solid #f1f5f9"
                            : "none",
                        transition: "background 0.2s",
                      }}
                    >
                      <th
                        scope="row"
                        style={{ ...td, fontWeight: 700, color: "#0f172a" }}
                      >
                        {r.nombre}
                      </th>
                      <td style={td}>{r.comuna}</td>
                      <td style={td}>{r.frecuencia}</td>
                      <td style={td}>
                        <span style={{ fontWeight: 600, color: "#0b5a94" }}>
                          {r.horario}
                        </span>
                      </td>
                      <td style={td}>
                        <span
                          style={{
                            background: "#f1f5f9",
                            padding: "4px 10px",
                            borderRadius: 8,
                            fontWeight: 600,
                          }}
                        >
                          {r.totalBarrios} barrios
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <ImpactoAmbiental />

      <Tarifas />

      <section
        className="normativity-section"
        id="normatividad"
        style={{ padding: "5rem 0", backgroundColor: "#f8fafc" }}
      >
        <div className="page-rail">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "12px",
              }}
            >
              <span
                className="pulse-badge"
                style={{
                  background: "rgba(11, 90, 148, 0.1)",
                  color: "#0b5a94",
                  borderColor: "rgba(11, 90, 148, 0.2)",
                }}
              >
                <BookOpenCheck size={14} /> DOCUMENTACIÓN Y LEYES
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(2.2rem, 4vw, 2.8rem)",
                margin: "0 0 1rem",
                color: "#0f172a",
                fontFamily: FUENTE_TITULOS,
                letterSpacing: "0.02em",
              }}
            >
              Marco normativo y reglamentos
            </h2>
            <p
              style={{
                color: "#475569",
                maxWidth: 650,
                margin: "0 auto",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}
            >
              Accede a los documentos oficiales que rigen la prestación del
              servicio público de aprovechamiento.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {DOCUMENTOS.map((d) => (
              <DocumentoCard key={d.id} doc={d} />
            ))}
          </div>

          <NormativaPanel onSelect={setNormaAbierta} />
        </div>
      </section>

      {mapaAbierto && <MapaModal onClose={() => setMapaAbierto(false)} />}
      {normaAbierta && (
        <DocumentoModal
          norma={normaAbierta}
          onClose={() => setNormaAbierta(null)}
        />
      )}
    </>
  );
}
