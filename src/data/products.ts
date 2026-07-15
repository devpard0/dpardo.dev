export interface Product {
  eyebrow: string;
  name: string;
  price: string;
  plazo: string;
  incluye: string[];
  noIncluye: string[];
  ctaLabel: string;
  ctaWaMessage: string;
}

export const products: Product[] = [
  {
    eyebrow: 'TIENDA ONLINE',
    name: 'Tienda online',
    price: 'Desde $18,000 MXN',
    plazo: 'Lista en 4 semanas',
    incluye: [
      'Diseño a medida, sin plantilla',
      'Hosting y dominio el primer año',
      'CFDI 4.0 configurado',
      'WhatsApp Business integrado',
      'Capacitación de 1 hora',
    ],
    noIncluye: [
      'Mantenimiento mensual (Plan Cuidado aparte)',
      'Pauta en redes sociales',
      'Fotografía profesional del producto',
    ],
    ctaLabel: 'Empezar esta tienda',
    ctaWaMessage: 'Hola, me interesa el paquete Tienda online. ¿Me dan detalles?',
  },
  {
    eyebrow: 'SITIO CORPORATIVO',
    name: 'Sitio corporativo',
    price: 'Desde $12,000 MXN',
    plazo: 'Lista en 3 semanas',
    incluye: [
      'Diseño a medida, sin plantilla',
      'Hosting y dominio el primer año',
      'CFDI 4.0 configurado',
      'Formulario de contacto + WhatsApp',
      'Capacitación de 1 hora',
    ],
    noIncluye: [
      'Mantenimiento mensual (Plan Cuidado aparte)',
      'Blog o noticias',
      'Sistema de reservaciones',
    ],
    ctaLabel: 'Empezar este sitio',
    ctaWaMessage: 'Hola, me interesa el paquete Sitio corporativo. ¿Me dan detalles?',
  },
  {
    eyebrow: 'APP A MEDIDA',
    name: 'App de reservaciones o pedidos',
    price: 'Desde $35,000 MXN',
    plazo: 'Lista en 6 semanas',
    incluye: [
      'Diseño a medida, sin plantilla',
      'Hosting y dominio el primer año',
      'CFDI 4.0 configurado',
      'WhatsApp Business + calendario',
      'Capacitación de 1 hora',
    ],
    noIncluye: [
      'Mantenimiento mensual (Plan Cuidado aparte)',
      'App nativa iOS/Android',
      'Integración con sistema de inventario externo',
    ],
    ctaLabel: 'Empezar esta app',
    ctaWaMessage: 'Hola, me interesa el paquete App de reservaciones. ¿Me dan detalles?',
  },
];
