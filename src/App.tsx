import React, { useState } from 'react';

// 1. Estructura Completa del Catálogo con Precios y Categorías
const CATALOG_DATA = {
  branding: {
    title: 'Branding e Identidad de Marca',
    services: [
      {
        name: 'Naming y Eslogan',
        price: 3000,
        desc: 'Desarrollo conceptual de nombres de marca únicos y eslóganes memorables.',
      },
      {
        name: 'Creación de Logotipo',
        price: 4000,
        desc: 'Diseño de logotipo original, adaptable y con alta fuerza visual.',
      },
    ],
  },
  manual: {
    title: 'Manual de Identidad Corporativa',
    services: [
      {
        name: 'Manual de Identidad Completo (Todos los servicios)',
        price: 11000,
        desc: 'Paquete integral que unifica toda la normativa y aplicaciones de tu marca.',
      },
      {
        name: 'Construcción Técnica del Logo',
        price: 2000,
        desc: 'Planimetría, retícula de construcción, áreas de protección y reducción mínima.',
      },
      {
        name: 'Definición de la Identidad Visual',
        price: 4000,
        desc: 'Establecimiento de paletas cromáticas corporativas, tipografías oficiales y usos correctos.',
      },
      {
        name: 'Montaje de Mockups',
        price: 1000,
        desc: 'Visualización realista de la marca aplicada en productos, papelería o entornos digitales.',
      },
    ],
  },
  web: {
    title: 'Diseño Web y Digital',
    services: [
      {
        name: 'Diapositivas Profesionales (10 láminas)',
        price: 3000,
        desc: 'Presentaciones corporativas de alto impacto con narrativa visual pulida.',
      },
      {
        name: 'Invitaciones Digitales Interactivas',
        price: 4000,
        desc: 'Formatos digitales con botones funcionales, mapas de ubicación y confirmación.',
      },
      {
        name: 'Invitaciones Digitales Estáticas',
        price: 1000,
        desc: 'Diseño estético ideal para envío rápido por mensajería o redes.',
      },
      {
        name: 'Videos Explicativos Cortos',
        price: 2000,
        desc: 'Cápsulas dinámicas optimizadas para retener la atención de tu audiencia.',
      },
    ],
  },
  social: {
    title: 'Diseño para Redes Sociales',
    services: [
      {
        name: 'Creación de Imágenes (Por Post)',
        price: 1000,
        desc: 'Contenido gráfico optimizado, estético y alineado a tu línea de comunicación.',
      },
      {
        name: 'Reels o Historias (Por tanda de 3 Stories)',
        price: 2000,
        desc: 'Formatos verticales dinámicos ideales para engagement diario.',
      },
      {
        name: 'Banners Corporativos',
        price: 1000,
        desc: 'Portadas estéticas para perfiles profesionales de Facebook, LinkedIn o YouTube.',
      },
    ],
  },
  editorial: {
    title: 'Diseño Editorial y Publicitario',
    services: [
      {
        name: 'Catálogos Extensos',
        price: 10000,
        desc: 'Maquetación integral de catálogos editoriales para exhibición premium de productos.',
      },
      {
        name: 'Maquetación de Trípticos',
        price: 3000,
        desc: 'Estructuración de folletos plegables informativos impresos o digitales.',
      },
      {
        name: 'Maquetación de Flyers',
        price: 1500,
        desc: 'Diseño publicitario de volantes comerciales de alto impacto.',
      },
      {
        name: 'Infografías Estáticas',
        price: 2000,
        desc: 'Traducción visual de datos complejos en un formato digerible y estético.',
      },
      {
        name: 'Tarjetas de Presentación',
        price: 1500,
        desc: 'Diseño de papelería personal o corporativa lista para impresión.',
      },
      {
        name: 'Maquetación de Lona',
        price: 1000,
        desc: 'Formatos a gran escala optimizados para visibilidad exterior.',
      },
      {
        name: 'Pósters Publicitarios',
        price: 2000,
        desc: 'Diseño de carteles conceptuales para eventos o promociones.',
      },
      {
        name: 'Diseño de Sellos',
        price: 1000,
        desc: 'Creación de isotipos simplificados aptos para grabado o estampado.',
      },
      {
        name: 'Creación de QR para WhatsApp',
        price: 1000,
        desc: 'Generación de código QR personalizado con link directo a tu chat.',
      },
    ],
  },
  menu: {
    title: 'Diseño de Menús',
    services: [
      {
        name: 'Menú con imágenes creadas por nuestro estudio',
        price: 6000,
        desc: 'Diseño premium utilizando recursos visuales de autoría propia de Skycolor.(2 a 4 Páginas)',
      },
      {
        name: 'Menú con edición de fotos del cliente',
        price: 5000,
        desc: 'Tratamiento, corrección cromática y retoque de tus platillos (2 a 4 Páginas).',
      },
      {
        name: 'Menú con creación de iconos',
        price: 4000,
        desc: 'Diseño complementado con iconografía minimalista a medida para cada sección (2 a 4 Páginas).',
      },
      {
        name: 'Menú con fotos del cliente (Sin retoques)',
        price: 3000,
        desc: 'Estructuración estética y maquetación de textos usando tus capturas originales (2 a 4 Páginas).',
      },
    ],
  },
  retoque: {
    title: 'Retoque Digital y Fotomontajes',
    services: [
      {
        name: 'Sesión de fotos con IA (3 fotos con misma temática)',
        price: 2000,
        desc: 'Generación de retratos sociales o conceptuales de alta calidad mediante inteligencia artificial.',
      },
      {
        name: 'Fotomontajes Complejos',
        price: 1000,
        desc: 'Integración, manipulación y fusión realista de múltiples elementos visuales.',
      },
      {
        name: 'Restauraciones de Fotos Dañadas',
        price: 833,
        desc: 'Recuperación de nitidez, eliminación de grietas y corrección de fotografías antiguas.',
      },
      {
        name: 'Colorización de Fotos Blanco y Negro',
        price: 833,
        desc: 'Inyección de paletas de color hiperrealistas a archivos monocromáticos.',
      },
      {
        name: 'Cambio de Fondo',
        price: 833,
        desc: 'Aislamiento perfecto de siluetas y reemplazo de entornos fotográficos.',
      },
    ],
  },
  obras: {
    title: 'Creación de Obras e Ilustración',
    services: [
      {
        name: 'Creación de Imagen Artística',
        price: 1500,
        desc: 'Desarrollo de piezas ilustradas o conceptuales de alta carga estética.',
      },
      {
        name: 'Creación de Imagen Artística (Solo Texto)',
        price: 500,
        desc: 'Composiciones tipográficas y letterings expresivos personalizados.',
      },
    ],
  },
  membresias: {
    title: 'Membresías Especiales',
    services: [],
    proximamente: true,
  },
};

export default function App() {
  // Control general de las secciones principales de la barra lateral
  const [mainTab, setMainTab] = useState('catalogo');
  // Control de las subcategorías internas del catálogo (se muestran abajo del logo principal)
  const [activeCategory, setActiveCategory] = useState('todos');

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Enlaces con estructura de renderizado directo e infalible de Google Drive
  const CONTACT_CONFIG = {
    whatsappUrl:
      'https://wa.me/5212216329665?text=Hola%20SKYCOLOR%20STUDIO,%20me%20gustar%C3%ADa%20cotizar%20un%20servicio.',
    instagramUrl: 'https://www.instagram.com/sky.color.studio/',
    facebookUrl:
      'https://www.facebook.com/profile.php?id=61590413647137&sk=photos',
    logoCabecera: 'https://i.postimg.cc/tRm0kjKt/SKYCOLOR-logo-horizontal.png',
    logoSidebar:
      'https://i.postimg.cc/pX9w1Svz/SKYCOLOR-PNG-Mesa-de-trabajo-1.png',
  };

  return (
    <div className="flex w-full min-h-screen bg-[#FDFBF7] text-[#4A3E3D] font-sans selection:bg-[#D4E2EC]">
      {/* ================= BARRA LATERAL (SIDEBAR ORIGINAL) ================= */}
      <aside className="w-64 bg-[#F4EFEA] border-r border-[#EFEBE4] flex flex-col justify-between fixed h-full z-10 hidden md:flex px-2">
        <div className="p-4">
          {/* Logo del Sidebar */}
          <div className="mb-0 mt-2 px-1">
            <img
              src={CONTACT_CONFIG.logoSidebar}
              alt="SKYCOLOR STUDIO"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Menú de Navegación Tradicional */}
          <nav className="space-y-1.5">
            <button
              onClick={() => setMainTab('inicio')}
              className={`w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                mainTab === 'inicio'
                  ? 'bg-[#D4E2EC] text-[#2C2524] shadow-sm'
                  : 'text-[#7A6A68] hover:bg-[#EFEBE4] hover:text-[#2C2524]'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Inicio
            </button>

            <button
              onClick={() => setMainTab('catalogo')}
              className={`w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                mainTab === 'catalogo'
                  ? 'bg-[#D4E2EC] text-[#2C2524] shadow-sm'
                  : 'text-[#7A6A68] hover:bg-[#EFEBE4] hover:text-[#2C2524]'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Catálogo de Servicios
            </button>

            <a
              href={CONTACT_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#7A6A68] hover:bg-[#EFEBE4] hover:text-[#2C2524] transition-all duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Chat de Soporte
            </a>
          </nav>
        </div>

        {/* Redes del sidebar */}
        <div className="p-4 border-t border-[#EFEBE4] space-y-1">
          <a
            href={CONTACT_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium text-[#7A6A68] hover:text-[#5A8296] hover:bg-[#EFEBE4]/50 transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            @sky.color.studio
          </a>
          <a
            href={CONTACT_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium text-[#7A6A68] hover:text-[#5A8296] hover:bg-[#EFEBE4]/50 transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            SKYCOLOR Studio
          </a>
        </div>
      </aside>

      {/* ================= CONTENIDO PRINCIPAL ================= */}
      <div className="flex-1 md:pl-64 flex flex-col justify-between min-h-screen">
        <div className="w-full">
          {/* Encabezado Principal Impecable (Renglon del tamaño manual: max-w-xl) */}
          <header className="max-w-full w-full px-8 md:px-16 pt-16 pb-6 text-center flex flex-col items-center px2">
            <div className="w-full max-w-xl mb-4">
              <img
                src={CONTACT_CONFIG.logoCabecera}
                alt="SKYCOLOR STUDIO"
                className="w-full h-auto object-contain mx-auto"
              />
            </div>
            <div className="inline-block px-4 py-1.5 mb-6 bg-[#E8F1F5] text-[#5A8296] text-xs font-semibold tracking-widest uppercase rounded-full">
              Estudio de Diseño Digital
            </div>
          </header>

          {/* VISTA: INICIO (Muestra el mensaje introductorio de bienvenida) */}
          {mainTab === 'inicio' && (
            <main className="max-w-full w-full px-8 md:px-16 pb-20 animate-fadeIn">
              <div className="bg-white rounded-2xl p-10 border border-[#EFEBE4] shadow-sm max-w-2xl mx-auto px-2">
                <h2 className="text-2xl font-light text-[#2C2524] mb-4">
                  ¡Te damos la bienvenida a nuestro espacio!
                </h2>
                <p className="text-sm text-[#7A6A68] font-light leading-relaxed mb-6">
                  Creamos soluciones visuales estéticas, minimalistas y
                  funcionales para elevar el valor de tu marca en el entorno
                  digital. Explora nuestro catálogo completo de servicios
                  diseñados con precisión tipográfica y composición limpia.
                </p>
                <button
                  onClick={() => setMainTab('catalogo')}
                  className="bg-[#5A8296] text-white justify-start px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#4A6E80] transition-all"
                >
                  Ver Catálogo de Servicios
                </button>
              </div>
            </main>
          )}

          {/* VISTA: CATÁLOGO (Aquí se inyecta tu nuevo menú horizontal de categorías debajo del logo) */}
          {mainTab === 'catalogo' && (
            <main className="max-w-4xl mx-auto px-6 pb-20 animate-fadeIn px2">
              {/* MENÚ HORIZONTAL DE SECCIONES (Justo abajo de la cabecera) */}
              <div className="mb-10 border-b border-[#EFEBE4] pb-4 flex flex-wrap justify-center gap-2 px-4">
                {' '}
                <button
                  onClick={() => setActiveCategory('todos')}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    activeCategory === 'todos'
                      ? 'bg-[#4A3E3D] text-white shadow-sm'
                      : 'bg-[#F4EFEA] text-[#7A6A68] hover:bg-[#EFEBE4]'
                  }`}
                >
                  Todos los Servicios
                </button>
                {Object.entries(CATALOG_DATA).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      activeCategory === key
                        ? 'bg-[#4A3E3D] text-white shadow-sm'
                        : 'bg-[#F4EFEA] text-[#7A6A68] hover:bg-[#EFEBE4]'
                    }`}
                  >
                    {value.title}
                  </button>
                ))}
              </div>

              {/* Lista Desplegable de Servicios con sus respectivos Precios */}
              <div className="space-y-12">
                {Object.entries(CATALOG_DATA).map(([categoryKey, category]) => {
                  if (
                    activeCategory !== 'todos' &&
                    activeCategory !== categoryKey
                  )
                    return null;

                  return (
                    <div key={categoryKey} className="animate-fadeIn">
                      <h2 className="text-lg font-medium text-[#2C2524] mb-6 flex items-center gap-2">
                        <span className="w-1 h-5 bg-[#5A8296] rounded-full inline-block"></span>
                        {category.title}
                      </h2>

                      {category.proximamente ? (
                        <div className="bg-[#F4EFEA]/60 rounded-2xl p-8 text-center border border-dashed border-[#EFEBE4]">
                          <p className="text-xs text-[#7A6A68] font-semibold tracking-wide uppercase">
                            ✨ Próximamente disponible
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {category.services.map((service, idx) => (
                            <div
                              key={idx}
                              className="bg-white rounded-2xl p-6 border border-[#EFEBE4] shadow-[0_4px_15px_rgba(239,235,228,0.2)] flex flex-col justify-between transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_8px_25px_rgba(212,226,236,0.3)]"
                            >
                              <div>
                                <div className="flex justify-between items-start gap-4 mb-2">
                                  <h3 className="text-sm font-medium text-[#2C2524] leading-snug">
                                    {service.name}
                                  </h3>
                                  <span className="text-xs font-semibold text-[#5A8296] bg-[#E8F1F5] px-2.5 py-1 rounded-lg whitespace-nowrap">
                                    {formatPrice(service.price)}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#7A6A68] font-light leading-relaxed mb-4">
                                  {service.desc}
                                </p>
                              </div>
                              <div>
                                <a
                                  href={`${
                                    CONTACT_CONFIG.whatsappUrl
                                  }%20Hola,%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(
                                    service.name
                                  )}.`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider text-[#7A6A68] hover:text-[#5A8296] uppercase transition-colors"
                                >
                                  Cotizar servicio →
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </main>
          )}
        </div>

        {/* Footer */}
        <footer className="w-full py-6 px-6 text-center text-xs text-[#7A6A68] font-light border-t border-[#EFEBE4] bg-[#F4EFEA]/50">
          © {new Date().getFullYear()} SKYCOLOR STUDIO. Todos los derechos
          reservados.
        </footer>
      </div>
    </div>
  );
}
