export interface TechCategory {
  label: string;
  items: string[];
}

export interface TechIntegration {
  iconName: string;
  title: string;
  description: string;
}

export const techCategories: TechCategory[] = [
  { label: 'Frontend', items: ['Next.js', 'React', 'Vue', 'Astro'] },
  { label: 'Backend', items: ['Node.js', 'Python', 'Go'] },
  { label: 'CMS y e-commerce', items: ['Shopify', 'Sanity', 'WordPress headless', 'Medusa'] },
  { label: 'Hosting y edge', items: ['Vercel', 'AWS', 'Cloudflare'] },
  { label: 'Pagos', items: ['Stripe', 'Mercado Pago', 'Conekta', 'PayPal'] },
  { label: 'IA', items: ['OpenAI', 'Anthropic', 'Hugging Face'] },
];

export const techIntegrations: TechIntegration[] = [
  {
    iconName: 'cfdi-doc',
    title: 'CFDI 4.0 + PAC autorizado',
    description: 'Tu tienda o sistema emite facturas electrónicas válidas para el SAT sin que tú toques el portal. El PAC lo resolvemos nosotros, tú no gestionas trámites.',
  },
  {
    iconName: 'chat-bubble',
    title: 'WhatsApp Business API',
    description: 'Pedidos, reservaciones y soporte directo en el chat que tu cliente ya usa. No le pides que se baje nada, no le pides que aprenda nada nuevo.',
  },
  {
    iconName: 'store',
    title: 'Mercado Libre y Mercado Pago',
    description: 'Si vendes en Mercado Libre, sincronizamos catálogo, stock y órdenes con tu tienda. Si cobras con Mercado Pago, lo conectamos a tu web y a tu CFDI.',
  },
  {
    iconName: 'bank-card',
    title: 'Herramientas locales de pago',
    description: 'Conekta, OXXO Pay, transferencia SPEI, tarjetas Banamex, BBVA y Santander. Tus clientes pagan como quieren, tú cobras como necesitas.',
  },
];
