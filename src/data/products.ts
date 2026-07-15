export interface Plan {
  emoji: string;
  eyebrow: string;
  name: string;
  price: string;
  description: string;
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
    price: 'Desde $4,500 MXN',
    description: 'Ideal para quien apenas comienza.',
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
    price: 'Desde $8,900 MXN',
    description: 'Para negocios que ya tienen clientes y quieren verse profesionales.',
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
    price: 'Desde $14,900 MXN',
    description: 'Para negocios que quieren que su sitio también trabaje.',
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
    price: 'Cotización personalizada',
    description: 'Para proyectos que ya no caben en un plan.',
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
