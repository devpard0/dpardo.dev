export interface Plan {
  emoji: string;
  eyebrow: string;
  name: string;
  price: string;
  description: string;
  highlights: string[];
  incluye: string[];
  mantenimiento?: string;
  para?: string[];
  ctaLabel: string;
  ctaWaMessage: string;
  isCustom?: boolean;
}

export const plans: Plan[] = [
  {
    emoji: '🌱',
    eyebrow: 'ETAPA 1',
    name: 'Primer Paso',
    price: '$4,500 MXN',
    description: 'Ideal para quien apenas comienza.',
    highlights: [
      'Landing page a medida',
      'Hosting, dominio y SSL',
      'WhatsApp y Google Maps',
      'Listo para Google',
    ],
    incluye: [
      'Landing page hecha a medida para tu negocio',
      'Tu dominio registrado y configurado',
      'Nosotros administramos el servidor, la seguridad y los respaldos',
      'Conexión segura con certificado SSL',
      'Botón de WhatsApp para que te escriban directo',
      'Mapa de Google con tu ubicación',
      'Formulario de contacto que llega a tu correo',
      'Tu sitio se verá perfecto desde cualquier dispositivo',
      'Sitio rápido que carga en segundos',
      'Dejamos tu sitio listo para que Google pueda encontrarlo',
    ],
    mantenimiento: 'Mantenimiento: $250/mes',
    ctaLabel: 'Quiero este plan',
    ctaWaMessage: 'Hola, me interesa el plan Primer Paso. ¿Me dan detalles?',
  },
  {
    emoji: '🚪',
    eyebrow: 'ETAPA 2',
    name: 'Presencia',
    price: '$8,900 MXN',
    description: 'Para negocios que ya tienen clientes y quieren verse profesionales.',
    highlights: [
      'Hasta 6 páginas',
      'Blog y galería',
      'Analytics y SEO inicial',
      'Redes sociales',
    ],
    incluye: [
      'Todo lo del plan Primer Paso, más:',
      'Hasta 6 páginas para contar todo lo que ofreces',
      'Blog para publicar noticias y novedades',
      'Galería de imágenes de tu trabajo',
      'Google Analytics para ver quién te visita',
      'Search Console para que Google te indexe',
      'Optimización inicial para buscadores',
      'Enlaces a tus redes sociales',
    ],
    mantenimiento: 'Mantenimiento: $450/mes',
    ctaLabel: 'Quiero este plan',
    ctaWaMessage: 'Hola, me interesa el plan Presencia. ¿Me dan detalles?',
  },
  {
    emoji: '🚀',
    eyebrow: 'ETAPA 3',
    name: 'Impulso',
    price: '$14,900 MXN',
    description: 'Para negocios que quieren que su sitio también trabaje.',
    highlights: [
      'Reservaciones en línea',
      'Catálogo y panel admin',
      'Correos con tu dominio',
      'Integraciones y SEO avanzado',
    ],
    incluye: [
      'Sistema de reservaciones o citas en línea',
      'Catálogo de tus productos o servicios',
      'Panel administrativo para que actualices tu contenido',
      'Correos con tu dominio (nombre@tunegocio.com)',
      'Integraciones con las herramientas que ya usas',
      'Optimización avanzada para buscadores',
    ],
    mantenimiento: 'Mantenimiento: $700/mes',
    ctaLabel: 'Quiero este plan',
    ctaWaMessage: 'Hola, me interesa el plan Impulso. ¿Me dan detalles?',
  },
  {
    emoji: '🛠',
    eyebrow: 'A MEDIDA',
    name: 'Sin Límites',
    price: 'Cotización',
    description: 'Para proyectos que ya no caben en un plan.',
    highlights: [
      'Sistemas y dashboards',
      'APIs y automatizaciones',
      'Inventarios',
      'Plataformas a medida',
    ],
    para: [
      'Sistemas',
      'Dashboards',
      'APIs',
      'Automatizaciones',
      'Inventarios',
      'Plataformas a medida',
    ],
    ctaLabel: 'Hablemos de tu proyecto',
    ctaWaMessage: 'Hola, tengo un proyecto a medida y quiero una cotización.',
    isCustom: true,
  },
];

export interface FeatureRow {
  feature: string;
  free: boolean | string;
  basic: boolean | string;
  business: boolean | string;
  enterprise: boolean | string;
}

export const featureMatrix: FeatureRow[] = [
  { feature: 'Landing page a medida', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Dominio y hosting', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Certificado SSL', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Botón de WhatsApp', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Mapa de Google', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Formulario de contacto', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Diseño responsivo', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'SEO básico', free: true, basic: true, business: true, enterprise: '—' },
  { feature: 'Hasta 6 páginas', free: false, basic: true, business: true, enterprise: '—' },
  { feature: 'Blog', free: false, basic: true, business: true, enterprise: '—' },
  { feature: 'Galería de imágenes', free: false, basic: true, business: true, enterprise: '—' },
  { feature: 'Google Analytics', free: false, basic: true, business: true, enterprise: '—' },
  { feature: 'Search Console', free: false, basic: true, business: true, enterprise: '—' },
  { feature: 'Enlaces a redes sociales', free: false, basic: true, business: true, enterprise: '—' },
  { feature: 'Reservaciones en línea', free: false, basic: false, business: true, enterprise: '—' },
  { feature: 'Catálogo de productos', free: false, basic: false, business: true, enterprise: '—' },
  { feature: 'Panel administrativo', free: false, basic: false, business: true, enterprise: '—' },
  { feature: 'Correos con tu dominio', free: false, basic: false, business: true, enterprise: '—' },
  { feature: 'Integraciones', free: false, basic: false, business: true, enterprise: '—' },
  { feature: 'SEO avanzado', free: false, basic: false, business: true, enterprise: '—' },
  { feature: 'Sistemas a medida', free: false, basic: false, business: false, enterprise: true },
  { feature: 'Dashboards', free: false, basic: false, business: false, enterprise: true },
  { feature: 'APIs y automatizaciones', free: false, basic: false, business: false, enterprise: true },
  { feature: 'Plataformas personalizadas', free: false, basic: false, business: false, enterprise: true },
];

export interface AddonService {
  name: string;
  price: string;
}

export const addonServices: AddonService[] = [
  { name: 'Página adicional', price: 'Desde $700' },
  { name: 'Correo empresarial', price: 'Desde $120/usuario' },
  { name: 'Blog', price: 'Desde $2,000' },
  { name: 'Catálogo', price: 'Desde $3,500' },
  { name: 'Reservaciones', price: 'Desde $4,000' },
  { name: 'Tienda en línea', price: 'Desde $10,000' },
  { name: 'Google Business Profile', price: 'Desde $1,000' },
  { name: 'SEO mensual', price: 'Desde $2,000' },
];
