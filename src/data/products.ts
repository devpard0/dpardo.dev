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
    emoji: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20.7 3.3S19.3 3 17.2 3c-5.5 0-15.6 2.1-14 17.8c1.1.1 2.2.2 3.2.2C24.3 21 20.7 3.3 20.7 3.3M7 17S7 7 17 7c0 0-6 2-10 10"/></svg>',
    eyebrow: 'ETAPA 1',
    name: 'Primer Paso',
    price: '4,500 MXN',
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
    emoji: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M14.98 2.5A6 6 0 0 0 15 2V1h-1.75a6 6 0 0 0-5.761 4.32A5.99 5.99 0 0 0 2.75 3H1v1a6 6 0 0 0 6 6h.25v4.25a.75.75 0 0 0 1.5 0V8H9a6 6 0 0 0 5.98-5.5m-6.203 4a4.5 4.5 0 0 1 4.473-4h.223A4.5 4.5 0 0 1 9 6.5zm-6.027-2a4.5 4.5 0 0 1 4.473 4H7a4.5 4.5 0 0 1-4.473-4z" clip-rule="evenodd"/></svg>',
    eyebrow: 'ETAPA 2',
    name: 'Presencia',
    price: '8,900 MXN',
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
    emoji: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M5 22v-2h6v-4H9q-2.075 0-3.537-1.463T4 11q0-1.5.825-2.762T7.05 6.4q.225-1.875 1.638-3.137T12 2t3.313 1.263T16.95 6.4q1.4.575 2.225 1.838T20 11q0 2.075-1.463 3.538T15 16h-2v4h6v2z"/></svg>',
    eyebrow: 'ETAPA 3',
    name: 'Impulso',
    price: '14,900 MXN',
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
    emoji: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17zM14.5 5.5l4 4"/><path d="M12 8L7 3L3 7l5 5M7 8L5.5 9.5M16 12l5 5l-4 4l-5-5m4 1l-1.5 1.5"/></g></svg>',
    eyebrow: 'A MEDIDA',
    name: 'Sin Límites',
    price: 'Cotización',
    description: 'Para proyectos que ya no caben en un plan.',
    highlights: [
      'Solución 100% a tu medida',
      'Escalable desde el día 1',
      'Tecnología moderna y eficiente',
      'Tú pones el límite',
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
